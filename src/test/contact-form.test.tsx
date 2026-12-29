import { describe, it, expect } from 'vitest'
import { render, fireEvent } from '@testing-library/react'
import { LocaleProvider } from '../lib/locale'
import { ContactForm } from '../components/ContactForm'
import { ui } from '../data/ui'

type FieldElement = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement

const fill = (id: string, value: string) => {
  const element = document.getElementById(id)
  expect(element).not.toBeNull()
  fireEvent.change(element as FieldElement, { target: { value } })
}

const submit = () => {
  const form = document.querySelector('form')
  expect(form).not.toBeNull()
  fireEvent.submit(form as HTMLFormElement)
}

const alertTexts = (): string[] =>
  Array.from(document.querySelectorAll('[role="alert"]')).map((node) => node.textContent ?? '')

describe('ContactForm validation and success', () => {
  it('shows required errors on empty submit', () => {
    render(
      <LocaleProvider>
        <ContactForm />
      </LocaleProvider>
    )

    submit()

    expect(alertTexts()).toContain(ui.formErrorRequired.ar)
    expect(alertTexts()).toContain(ui.formErrorMessageMin.ar)
    expect(document.querySelector('[role="status"]')).toBeNull()
  })

  it('shows an error for an invalid email', () => {
    render(
      <LocaleProvider>
        <ContactForm />
      </LocaleProvider>
    )

    fill('contact-name', 'Test User')
    fill('contact-email', 'not-an-email')
    fill('contact-phone', '01551234567')
    fill('contact-message', 'This is a long message')
    submit()

    expect(alertTexts()).toContain(ui.formErrorEmail.ar)
    expect(alertTexts()).not.toContain(ui.formErrorRequired.ar)
    expect(document.querySelector('[role="status"]')).toBeNull()
  })

  it('accepts a valid Egyptian mobile and reaches the success state', () => {
    render(
      <LocaleProvider>
        <ContactForm />
      </LocaleProvider>
    )

    fill('contact-name', 'Test User')
    fill('contact-email', 'test@example.com')
    fill('contact-phone', '01551234567')
    fill('contact-message', 'This is a long message')
    submit()

    expect(document.body.textContent).toContain(ui.formSuccessTitle.ar)
    expect(document.querySelector('form')).toBeNull()
  })

  it('rejects an invalid Egyptian mobile', () => {
    render(
      <LocaleProvider>
        <ContactForm />
      </LocaleProvider>
    )

    fill('contact-name', 'Test User')
    fill('contact-email', 'test@example.com')
    fill('contact-phone', '01331234567')
    fill('contact-message', 'This is a long message')
    submit()

    expect(alertTexts()).toContain(ui.formErrorPhone.ar)
    expect(document.querySelector('[role="status"]')).toBeNull()
  })
})
