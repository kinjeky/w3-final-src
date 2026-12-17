import emailjs from '@emailjs/browser'

export function initEmailForm() {
  const formulaire = document.querySelector('#formulaire-contact')
  if (!formulaire) return

  emailjs.init({ publicKey: 'IKD4M33DRXD1wOQFs' })

  const SERVICE_ID = 'service_6zu0rxi'
  const TEMPLATE_ID = 'template_axxxtuj'

  const bouton = formulaire.querySelector("button[type='submit']")
  const retour = document.querySelector('#retour-envoi')

  formulaire.addEventListener('submit', (event) => {
    event.preventDefault() // évite le rechargement de la page
    bouton.disabled = true // évite les envois en double

    const templateParams = {
      mon_sujet: formulaire.sujet.value, // <input name="sujet">
      mon_message: formulaire.message.value, // <textarea name="message">
      email: formulaire.courriel.value, // <input name="courriel">
      name: formulaire.nom.value, // <input name="nom">
    }

    emailjs
      .send(SERVICE_ID, TEMPLATE_ID, templateParams)
      .then(() => {
        // Succès
        retour.className = 'alert alert-success'
        retour.textContent = 'Merci ! Votre message a bien été envoyé.'
        formulaire.reset()
      })
      .catch(() => {
        // Erreur
        retour.className = 'alert alert-error'
        retour.textContent = "Oups ! L'envoi a échoué. Veuillez réessayer plus tard."
      })
      .finally(() => {
        bouton.disabled = false
      })
  })
}
