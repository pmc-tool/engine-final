/**
 * Mock Data - Sample site with pages and sections
 * Used for development and testing
 */

import type { Site, Page, Section } from '../types/content'

const now = new Date().toISOString()

const mockSections: Section[] = [
  {
    id: 'section-1',
    pageId: 'page-home',
    type: 'hero',
    title: 'Hero Section',
    order: 0,
    fields: {
      heading: 'Welcome to Your PMC Site',
      subheading: 'Build beautiful websites with AI assistance',
      ctaText: 'Get Started',
      ctaUrl: '#',
      backgroundImage: {
        url: 'https://images.unsplash.com/photo-1557683316-973673baf926?w=1200&h=600&fit=crop',
        alt: 'Abstract gradient background',
      },
    },
    metadata: {
      createdAt: now,
      updatedAt: now,
    },
  },
  {
    id: 'section-2',
    pageId: 'page-home',
    type: 'features',
    title: 'Features Section',
    order: 1,
    fields: {
      heading: 'Key Features',
      features: [
        {
          title: 'AI-Powered Editing',
          description: 'Let AI help you write and refine content',
          icon: '🤖',
        },
        {
          title: 'Live Preview',
          description: 'See changes in real-time as you edit',
          icon: '👁️',
        },
        {
          title: 'Easy Publishing',
          description: 'Deploy your site with one click',
          icon: '🚀',
        },
      ],
    },
    metadata: {
      createdAt: now,
      updatedAt: now,
    },
  },
  {
    id: 'section-3',
    pageId: 'page-home',
    type: 'cta',
    title: 'Call to Action',
    order: 2,
    fields: {
      heading: 'Ready to get started?',
      buttonText: 'Start Building',
      buttonUrl: '#',
    },
    metadata: {
      createdAt: now,
      updatedAt: now,
    },
  },
  {
    id: 'section-4',
    pageId: 'page-about',
    type: 'content',
    title: 'About Content',
    order: 0,
    fields: {
      heading: 'About Us',
      content:
        'We are a team dedicated to making website building accessible to everyone through the power of AI.',
    },
    metadata: {
      createdAt: now,
      updatedAt: now,
    },
  },
  {
    id: 'section-5',
    pageId: 'page-contact',
    type: 'form',
    title: 'Contact Form',
    order: 0,
    fields: {
      heading: 'Get in Touch',
      submitText: 'Send Message',
      fields: ['name', 'email', 'message'],
    },
    metadata: {
      createdAt: now,
      updatedAt: now,
    },
  },
]

const mockPages: Page[] = [
  {
    id: 'page-home',
    title: 'Home',
    slug: '/',
    order: 0,
    sections: mockSections.filter((s) => s.pageId === 'page-home'),
    metadata: {
      createdAt: now,
      updatedAt: now,
      published: true,
    },
  },
  {
    id: 'page-about',
    title: 'About',
    slug: '/about',
    order: 1,
    sections: mockSections.filter((s) => s.pageId === 'page-about'),
    metadata: {
      createdAt: now,
      updatedAt: now,
      published: true,
    },
  },
  {
    id: 'page-contact',
    title: 'Contact',
    slug: '/contact',
    order: 2,
    sections: mockSections.filter((s) => s.pageId === 'page-contact'),
    metadata: {
      createdAt: now,
      updatedAt: now,
      published: false,
    },
  },
]

export const mockSite: Site = {
  id: 'site-1',
  name: 'My PMC Site',
  logoUrl: null,
  pages: mockPages,
  metadata: {
    createdAt: now,
    updatedAt: now,
  },
}

// Helper function to get page by ID
export function getPageById(pageId: string): Page | undefined {
  return mockSite.pages.find((p) => p.id === pageId)
}

// Helper function to get section by ID
export function getSectionById(sectionId: string): Section | undefined {
  for (const page of mockSite.pages) {
    const section = page.sections.find((s) => s.id === sectionId)
    if (section) return section
  }
  return undefined
}
