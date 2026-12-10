import { getPermalink } from './utils/permalinks';

export const headerData = {
  links: [
    {
      text: 'About',
      href: getPermalink('/#about'),
    },
    {
      text: 'Services',
      href: getPermalink('/#services'),
    },
    {
      text: 'Highlights',
      href: getPermalink('/#highlights'),
    },
    {
      text: 'FAQ',
      href: getPermalink('/#faq'),
    },
  ],
  actions: [
    {
      text: 'Book a Consultation',
      href: getPermalink('/#booking'),
    },
  ],
};

export const footerData = {
  links: [
    {
      title: 'Explore',
      links: [
        { text: 'About Louis', href: getPermalink('/#about') },
        { text: 'Services', href: getPermalink('/#services') },
        { text: 'Highlights', href: getPermalink('/#highlights') },
        { text: 'FAQ', href: getPermalink('/#faq') },
      ],
    },
    {
      title: 'Connect',
      links: [
        {
          text: 'Book a Consultation',
          href: getPermalink('/#booking'),
        },
        {
          text: 'Personal Website',
          href: 'https://louisjgreen.com',
        },
        {
          text: 'Handle',
          href: 'https://joinhandle.app',
        },
      ],
    },
  ],

  secondaryLinks: [],

  socialLinks: [],

  footNote: `
    &copy; ${new Date().getFullYear()} Louis Green.
    All rights reserved.
  `,
};