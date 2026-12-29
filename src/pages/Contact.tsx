import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { ContactForm } from '../components/ContactForm'
import { FaqAccordion } from '../components/FaqAccordion'
import { SEOHead } from '../components/SEOHead'
import { SectionHeader } from '../components/SectionHeader'
import { Container } from '../components/ui/container'
import { branches } from '../data/branches'
import { faqs } from '../data/faqs'
import { site } from '../data/site'
import { toWaDigits } from '../lib/format'
import { useLocale } from '../lib/locale'

export function Contact() {
  const { t, pick } = useLocale()
  const orderedBranches = [...branches].sort((a, b) => Number(b.primary) - Number(a.primary))
  const faqPageJsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: pick(item.question, item.questionEn),
      acceptedAnswer: { '@type': 'Answer', text: pick(item.answer, item.answerEn) },
    })),
  }
  const waHref = `https://wa.me/${toWaDigits(site.whatsapp)}?text=${encodeURIComponent(t('whatsappPrefill'))}`

  return (
    <>
      <SEOHead
        title={t('seoContactTitle')}
        description={t('seoContactDescription')}
        jsonLd={faqPageJsonLd}
      />
      <section className="bg-ink py-16 text-sand sm:py-20">
        <Container>
          <p className="text-sm font-semibold text-terracotta">{t('breadcrumbContact')}</p>
          <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
            {t('sectionContact')}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-sand/75">{t('contactFormTitle')}</p>
        </Container>
      </section>

      <section className="py-14 sm:py-16">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="mb-6 font-display text-2xl font-bold text-ink">{t('contactFormTitle')}</h2>
            <ContactForm />
          </div>

          <div>
            <h2 className="mb-6 font-display text-2xl font-bold text-ink">{t('contactQuickPickTitle')}</h2>
            <ul className="space-y-4">
              {orderedBranches.map((branch) => (
                <li key={branch.id} className="rounded-lg border border-border bg-surface p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-ink">
                      {pick(branch.city, branch.cityEn)} — {pick(branch.neighborhood, branch.neighborhoodEn)}
                    </h3>
                    {branch.primary && (
                      <span className="rounded bg-terracotta px-2 py-0.5 text-xs font-semibold text-white">
                        {t('branchPrimaryLabel')}
                      </span>
                    )}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                    <a
                      href={`tel:${branch.landline.replace(/[^\d+]/g, '')}`}
                      className="inline-flex items-center gap-1 text-ink hover:text-terracotta"
                    >
                      <Phone size={15} aria-hidden="true" />
                      {branch.landline}
                    </a>
                    <a
                      href={`https://wa.me/${toWaDigits(branch.whatsapp)}?text=${encodeURIComponent(t('whatsappPrefill'))}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-ink hover:text-terracotta"
                    >
                      <MessageCircle size={15} aria-hidden="true" />
                      {t('branchWhatsappLabel')}
                    </a>
                    <a
                      href={`mailto:${branch.email}`}
                      className="inline-flex items-center gap-1 text-ink hover:text-terracotta"
                      aria-label={t('branchEmailLabel')}
                    >
                      <Mail size={15} aria-hidden="true" />
                      {branch.email}
                    </a>
                    <a
                      href={branch.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-ink hover:text-terracotta"
                      aria-label={t('branchMapLabel')}
                    >
                      <MapPin size={15} aria-hidden="true" />
                      {t('branchMapLabel')}
                    </a>
                  </div>
                </li>
              ))}
            </ul>

            <h2 className="mb-4 mt-10 font-display text-2xl font-bold text-ink">{t('contactWhatsappTitle')}</h2>
            <div className="flex flex-wrap gap-3">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded bg-success px-4 py-2 text-sm font-semibold text-white hover:opacity-90"
              >
                <MessageCircle size={16} aria-hidden="true" />
                {t('footerWhatsApp')}
              </a>
              <a
                href={`tel:${site.phone}`}
                className="inline-flex items-center gap-2 rounded border border-ink/20 px-4 py-2 text-sm font-semibold text-ink hover:bg-ink/5"
              >
                <Phone size={16} aria-hidden="true" />
                <span dir="ltr">{site.phone}</span>
              </a>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-surface py-14 sm:py-16">
        <Container maxWidth="lg">
          <SectionHeader title={t('homeFaqTitle')} subtitle={t('homeFaqSubtitle')} />
          <FaqAccordion items={faqs} />
        </Container>
      </section>
    </>
  )
}
