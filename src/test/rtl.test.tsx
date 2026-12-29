import { describe, it, expect } from 'vitest'
import { render, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { LocaleProvider } from '../lib/locale'
import { App } from '../App'
import { ui } from '../data/ui'

describe('RTL layout', () => {
  it('defaults to dir=rtl/lang=ar and flips to ltr/en on toggle', () => {
    render(
      <LocaleProvider>
        <MemoryRouter>
          <App />
        </MemoryRouter>
      </LocaleProvider>
    )

    expect(document.documentElement.dir).toBe('rtl')
    expect(document.documentElement.lang).toBe('ar')

    const toggle = Array.from(document.querySelectorAll('button')).find(
      (button) => button.getAttribute('aria-label') === ui.langSwitchToEnglish.ar
    )
    expect(toggle).not.toBeNull()

    fireEvent.click(toggle as HTMLButtonElement)
    expect(document.documentElement.dir).toBe('ltr')
    expect(document.documentElement.lang).toBe('en')

    fireEvent.click(toggle as HTMLButtonElement)
    expect(document.documentElement.dir).toBe('rtl')
    expect(document.documentElement.lang).toBe('ar')
  })
})
