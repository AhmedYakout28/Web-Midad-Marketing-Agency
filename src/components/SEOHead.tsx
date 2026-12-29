import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { branches } from '../data/branches'
import { site } from '../data/site'
import { useLocale } from '../lib/locale'
import { SITE_ORIGIN } from '../lib/seo'

export interface SEOHeadProps {
  title: string
  description: string
  jsonLd?: Record<string, unknown>
}

/**
 * Manages document.title plus description/OG/Twitter/canonical meta tags and
 * a single JSON-LD script. All created nodes are removed on unmount or when
 * the effect re-runs (route change / locale change), so exactly one set of
 * tags exists at any time.
 */
export function SEOHead({ title, description, jsonLd }: SEOHeadProps) {
  const { pick, locale } = useLocale()
  const location = useLocation()

  useEffect(() => {
    const created: HTMLElement[] = []

    const addMeta = (attrs: Record<string, string>): HTMLElement => {
      const el = document.createElement('meta')
      for (const key of Object.keys(attrs)) {
        el.setAttribute(key, attrs[key])
      }
      document.head.appendChild(el)
      created.push(el)
      return el
    }

    const addLink = (rel: string, href: string): HTMLElement => {
      const el = document.createElement('link')
      el.setAttribute('rel', rel)
      el.setAttribute('href', href)
      document.head.appendChild(el)
      created.push(el)
      return el
    }

    const addJsonLdScript = (text: string): HTMLElement => {
      const el = document.createElement('script')
      el.setAttribute('type', 'application/ld+json')
      el.setAttribute('id', 'seo-jsonld')
      el.textContent = text
      document.head.appendChild(el)
      created.push(el)
      return el
    }

    const primaryBranch = branches.find((branch) => branch.primary)
    const organization: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: pick(site.name, site.nameEn),
      url: SITE_ORIGIN,
      email: site.email,
      telephone: site.phone,
    }
    if (primaryBranch) {
      organization.address = {
        '@type': 'PostalAddress',
        streetAddress: pick(primaryBranch.address, primaryBranch.addressEn),
        addressLocality: pick(primaryBranch.city, primaryBranch.cityEn),
      }
    }

    const jsonLdList: Array<Record<string, unknown>> = [organization]
    if (jsonLd) {
      jsonLdList.push(jsonLd)
    }

    const siteName = pick(site.name, site.nameEn)
    document.title = `${title} — ${siteName}`

    addMeta({ name: 'description', content: description })
    addMeta({ property: 'og:title', content: title })
    addMeta({ property: 'og:description', content: description })
    addMeta({ property: 'og:type', content: 'website' })
    addMeta({
      property: 'og:url',
      content: new URL(location.pathname, SITE_ORIGIN).toString(),
    })
    addMeta({ property: 'og:locale', content: locale === 'ar' ? 'ar_AR' : 'en_US' })
    addMeta({ name: 'twitter:card', content: 'summary' })
    addMeta({ name: 'twitter:title', content: title })
    addMeta({ name: 'twitter:description', content: description })
    addLink('canonical', new URL(location.pathname, SITE_ORIGIN).toString())

    addJsonLdScript(JSON.stringify(jsonLdList))

    return () => {
      for (const node of created) {
        node.remove()
      }
    }
    // Re-run when the resolved strings, the JSON-LD payload, or the route change.
  }, [title, description, jsonLd ? JSON.stringify(jsonLd) : undefined, location.pathname, pick, locale])

  return null
}
