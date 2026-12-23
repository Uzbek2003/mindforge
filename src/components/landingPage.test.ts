import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

const ROOT = join(import.meta.dirname, '../..')

describe('MindForge marketing website', () => {
  it('keeps the public landing page branded and linked to play', () => {
    const landing = readFileSync(join(ROOT, 'src/components/LandingPage.tsx'), 'utf8')
    const app = readFileSync(join(ROOT, 'src/App.tsx'), 'utf8')

    expect(landing).toContain('Forge knowledge.')
    expect(landing).toContain('One puzzle at a time.')
    expect(landing).toContain('Play free')
    expect(landing).toContain('SUPPORT_EMAIL')
    expect(landing).toContain('onOpenLegal')
    expect(landing).toContain('onOpenAdventure')
    expect(app).toContain("screen === 'landing'")
    expect(app).toContain("pushAppPath(gameHomePath())")
    expect(app).toContain("'/play'")
  })
})
