import { useState } from 'react'
import type { ChangeEvent, FormEvent, ReactNode } from 'react'
import { services } from '../data/services'
import { packages } from '../data/packages'
import { useLocale } from '../lib/locale'
import { formatEgp, toWaDigits } from '../lib/format'
import { Button, buttonVariants, cn } from './ui/button'

interface FormValues {
  name: string
  company: string
  email: string
  phone: string
  budget: string
  service: string
  message: string
}

type ErrorField = 'name' | 'email' | 'phone' | 'message'
type FormErrors = Partial<Record<ErrorField, string>>

type FieldElement = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement

const initialValues: FormValues = {
  name: '',
  company: '',
  email: '',
  phone: '',
  budget: '',
  service: '',
  message: '',
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const phonePattern = /^(\+?20|0)?1[0125]\d{8}$/

const controlClass =
  'h-11 w-full rounded-md border border-border bg-surface px-3 text-ink placeholder:text-ink/40 focus:outline-none focus:ring-2 focus:ring-terracotta'
const controlErrorClass = 'border-error focus:ring-error'

interface FieldProps {
  id: string
  label: string
  error?: string
  children: ReactNode
}

function Field({ id, label, error, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-sm text-error">
          {error}
        </p>
      )}
    </div>
  )
}

export function ContactForm() {
  const { t, pick } = useLocale()
  const [values, setValues] = useState<FormValues>(initialValues)
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)

  const validate = (input: FormValues): FormErrors => {
    const next: FormErrors = {}

    if (!input.name.trim()) next.name = t('formErrorRequired')

    if (!input.email.trim()) {
      next.email = t('formErrorRequired')
    } else if (!emailPattern.test(input.email.trim())) {
      next.email = t('formErrorEmail')
    }

    const phone = input.phone.replace(/\s/g, '')
    if (!phone) {
      next.phone = t('formErrorRequired')
    } else if (!phonePattern.test(phone)) {
      next.phone = t('formErrorPhone')
    }

    if (input.message.trim().length < 10) next.message = t('formErrorMessageMin')

    return next
  }

  const updateField =
    (field: keyof FormValues) => (event: ChangeEvent<FieldElement>) => {
      const { value } = event.target
      setValues((prev) => ({ ...prev, [field]: value }))
      setErrors((prev) => {
        if (!(field in prev)) return prev
        const next = { ...prev }
        delete next[field as ErrorField]
        return next
      })
    }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) setSubmitted(true)
  }

  const handleReset = () => {
    setValues(initialValues)
    setErrors({})
    setSubmitted(false)
  }

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-lg border border-success/30 bg-success/5 p-8 text-center"
      >
        <h3 className="font-display text-2xl font-bold text-ink">{t('formSuccessTitle')}</h3>
        <p className="mt-2 text-ink/70">{t('formSuccessBody')}</p>
        <a
          href={`https://wa.me/${toWaDigits(values.phone)}`}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-block text-sm font-semibold text-terracotta hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
        >
          {t('formWhatsappCta')}
        </a>
        <button
          type="button"
          onClick={handleReset}
          className={cn(buttonVariants({ variant: 'outline', size: 'md' }), 'mt-6')}
        >
          {t('formSuccessReset')}
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <div className="grid gap-5 md:grid-cols-2">
        <Field id="contact-name" label={t('formNameLabel')} error={errors.name}>
          <input
            id="contact-name"
            name="name"
            type="text"
            value={values.name}
            onChange={updateField('name')}
            placeholder={t('formNamePlaceholder')}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            className={cn(controlClass, errors.name && controlErrorClass)}
          />
        </Field>

        <Field id="contact-company" label={t('formCompanyLabel')}>
          <input
            id="contact-company"
            name="company"
            type="text"
            value={values.company}
            onChange={updateField('company')}
            placeholder={t('formCompanyPlaceholder')}
            className={controlClass}
          />
        </Field>

        <Field id="contact-email" label={t('formEmailLabel')} error={errors.email}>
          <input
            id="contact-email"
            name="email"
            type="email"
            value={values.email}
            onChange={updateField('email')}
            placeholder={t('formEmailPlaceholder')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            className={cn(controlClass, errors.email && controlErrorClass)}
          />
        </Field>

        <Field id="contact-phone" label={t('formPhoneLabel')} error={errors.phone}>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            value={values.phone}
            onChange={updateField('phone')}
            placeholder={t('formPhonePlaceholder')}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
            className={cn(controlClass, errors.phone && controlErrorClass)}
          />
        </Field>

        <Field id="contact-budget" label={t('formBudgetLabel')}>
          <select
            id="contact-budget"
            name="budget"
            value={values.budget}
            onChange={updateField('budget')}
            className={controlClass}
          >
            <option value="">{t('formSelectBudget')}</option>
            {packages.map((pkg) => (
              <option key={pkg.id} value={pkg.id}>
                {pick(pkg.name, pkg.nameEn)} — {formatEgp(Number(pkg.price.replace(/,/g, '')))}
              </option>
            ))}
          </select>
        </Field>

        <Field id="contact-service" label={t('formServiceLabel')}>
          <select
            id="contact-service"
            name="service"
            value={values.service}
            onChange={updateField('service')}
            className={controlClass}
          >
            <option value="">{t('formSelectService')}</option>
            {services.map((service) => (
              <option key={service.id} value={service.id}>
                {pick(service.title, service.titleEn)}
              </option>
            ))}
          </select>
        </Field>

        <div className="md:col-span-2">
          <Field id="contact-message" label={t('formMessageLabel')} error={errors.message}>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              value={values.message}
              onChange={updateField('message')}
              placeholder={t('formMessagePlaceholder')}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'contact-message-error' : undefined}
              className={cn(controlClass, 'h-auto py-2', errors.message && controlErrorClass)}
            />
          </Field>
        </div>
      </div>

      <Button type="submit" size="lg" className="w-full md:w-auto md:self-start">
        {t('formSubmitLabel')}
      </Button>
    </form>
  )
}
