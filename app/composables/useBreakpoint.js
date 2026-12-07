import MobileDetect from 'mobile-detect'

// Breakpoints that switch the `[mobile, desktop]` responsive props of components.
// On the server the user agent decides; on the client media queries take over.
const breakpoints = {
  xxs: '(min-width: 0) and (max-width: 359px)',
  xs: '(min-width: 360px) and (max-width: 413px)',
  sm: '(min-width: 414px) and (max-width: 759px)',
  md: '(min-width: 880px)'
}

export const useBreakpoint = () => useState('breakpoint', () => {
  if (import.meta.server) {
    const { 'user-agent': userAgent = '' } = useRequestHeaders(['user-agent'])

    return new MobileDetect(userAgent).mobile() ? 'sm' : 'md'
  }

  return 'md'
})

export const watchBreakpoints = (breakpoint) => {
  const matches = query => window.matchMedia(query).matches

  Object.entries(breakpoints).forEach(([name, query]) => {
    window.matchMedia(query).addEventListener('change', (event) => {
      if (event.matches) breakpoint.value = name
    })
  })

  const current = Object.keys(breakpoints).find(name => matches(breakpoints[name]))

  if (current) breakpoint.value = current
}
