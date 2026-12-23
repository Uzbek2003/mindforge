import { describe, expect, it } from 'vitest'
import {
  isLandingPath,
  isPlayPath,
  legalPathToScreen,
  screenToLegalPath,
  stripBase,
  withBase,
} from './routes'

describe('app routes', () => {
  it('treats the site root as the landing path', () => {
    expect(isLandingPath('/')).toBe(true)
    expect(isLandingPath('/index.html')).toBe(true)
    expect(isLandingPath('/play')).toBe(false)
  })

  it('recognizes the playable game path', () => {
    expect(isPlayPath('/play')).toBe(true)
    expect(isPlayPath('/play/')).toBe(true)
    expect(isPlayPath('/')).toBe(false)
  })

  it('maps public legal URLs onto in-app legal screens', () => {
    expect(legalPathToScreen('/privacy')).toBe('privacy')
    expect(legalPathToScreen('/terms')).toBe('terms')
    expect(legalPathToScreen('/about')).toBe('about')
    expect(legalPathToScreen('/support')).toBe('contact')
    expect(legalPathToScreen('/play')).toBeNull()
    expect(screenToLegalPath('contact')).toBe('/support')
  })

  it('keeps withBase and stripBase inverse on the default root base', () => {
    expect(withBase('/')).toBe('/')
    expect(withBase('/play')).toBe('/play')
    expect(stripBase('/play')).toBe('/play')
    expect(stripBase('/privacy')).toBe('/privacy')
  })
})
