import { describe, it, expect } from 'vitest'
import { services } from '../data/services'
import { pillars } from '../data/pillars'
import { branches } from '../data/branches'
import { caseStudies } from '../data/caseStudies'
import { packages } from '../data/packages'
import { testimonials } from '../data/testimonials'
import { teamMembers } from '../data/team'
import { faqs } from '../data/faqs'

describe('content completeness', () => {
  it('has 16 services', () => {
    expect(services.length).toBe(16)
  })

  it('has 5 pillars', () => {
    expect(pillars.length).toBe(5)
  })

  it('has 8 branches: 6 Egyptian + 2 GCC, exactly one primary', () => {
    expect(branches.length).toBe(8)
    expect(branches.filter((branch) => !branch.gcc).length).toBe(6)
    expect(branches.filter((branch) => branch.gcc).length).toBe(2)
    expect(branches.filter((branch) => branch.primary).length).toBe(1)
  })

  it('has 6 cases: 3 featured', () => {
    expect(caseStudies.length).toBe(6)
    expect(caseStudies.filter((item) => item.featured).length).toBe(3)
  })

  it('has 3 packages: one popular', () => {
    expect(packages.length).toBe(3)
    expect(packages.filter((item) => item.popular).length).toBe(1)
  })

  it('has 4 testimonials, all sample:true', () => {
    expect(testimonials.length).toBe(4)
    for (const testimonial of testimonials) {
      expect(testimonial.sample).toBe(true)
    }
  })

  it('has 5 team members', () => {
    expect(teamMembers.length).toBe(5)
  })

  it('has 8 faqs', () => {
    expect(faqs.length).toBe(8)
  })

  it('every service has equal AR/EN deliverable arrays', () => {
    for (const service of services) {
      expect(service.deliverables.length).toBe(service.deliverablesEn.length)
    }
  })
})
