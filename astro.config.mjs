// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://binthere.tech',
  integrations: [
    starlight({
      title: 'binthere',
      description: 'Never lose your stuff again. AI-powered inventory for bins, drawers, and storage.',
      customCss: ['./src/styles/global.css'],
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/patrickisgreat/binthere' },
      ],
      sidebar: [
        {
          label: 'Start here',
          items: [
            { label: 'Getting started', slug: 'docs/getting-started' },
            { label: 'FAQ', slug: 'faq' },
            { label: 'Feedback & feature requests', slug: 'feedback' },
          ],
        },
        {
          label: 'Guides',
          items: [
            { label: 'Bins & QR labels', slug: 'docs/bins' },
            { label: 'Zones', slug: 'docs/zones' },
            { label: 'AI scanning', slug: 'docs/ai-scanning' },
            { label: 'Checkout & return', slug: 'docs/checkout' },
            { label: 'NFC tags', slug: 'docs/nfc' },
            { label: 'Household sharing', slug: 'docs/sharing' },
            { label: 'Reports & analytics', slug: 'docs/reports' },
          ],
        },
        {
          label: 'Legal',
          items: [
            { label: 'Privacy policy', slug: 'privacy' },
            { label: 'Terms of use', slug: 'terms' },
          ],
        },
      ],
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
