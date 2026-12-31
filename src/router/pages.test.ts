import { describe, expect, it } from 'vitest'
import router from './index'
import { HOME_TITLE, pages } from './pages'

describe('画面ごとの題', () => {
  it('何待ち以外のすべての画面が、題と説明を持つ', () => {
    const names = router.getRoutes().map((route) => route.path)
    expect(names.sort()).toEqual(['/', ...pages.map((page) => `/${page.name}`)].sort())
  })

  it('画面を移ると、題がその画面のものになる', async () => {
    for (const page of pages) {
      await router.push(`/${page.name}`)
      expect(document.title).toBe(page.title)
    }
    await router.push('/')
    expect(document.title).toBe(HOME_TITLE)
  })
})
