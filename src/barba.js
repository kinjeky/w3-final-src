import barba from '@barba/core'

export function barbaInit(onEnter) {
  barba.init({
    transitions: [],
  })
  barba.hooks.enter(() => onEnter?.())
}
