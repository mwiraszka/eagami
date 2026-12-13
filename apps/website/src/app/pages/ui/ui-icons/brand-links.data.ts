import type { BrandLinkType } from '@app/i18n/web-messages.types';

export interface BrandLink {
  brand: string;
  href: string;
  type: BrandLinkType;
}

export const BRAND_LINKS: ReadonlyArray<BrandLink> = [
  {
    brand: 'Android',
    href: 'https://developer.android.com/distribute/marketing-tools/brand-guidelines',
    type: 'brandGuidelines',
  },
  { brand: 'Angular', href: 'https://angular.dev/press-kit', type: 'pressKit' },
  { brand: 'Anthropic', href: 'https://www.anthropic.com/', type: 'website' },
  { brand: 'Bluesky', href: 'https://bsky.app/', type: 'website' },
  {
    brand: 'Cloudflare',
    href: 'https://www.cloudflare.com/logo/',
    type: 'logoAndBrandAssets',
  },
  { brand: 'Discord', href: 'https://discord.com/branding', type: 'brandGuidelines' },
  {
    brand: 'Docker',
    href: 'https://www.docker.com/company/newsroom/media-resources/',
    type: 'mediaResources',
  },
  { brand: 'Dropbox', href: 'https://brand.dropbox.com/', type: 'brandGuidelines' },
  {
    brand: 'Facebook',
    href: 'https://about.meta.com/brand/resources/facebookapp/logo/',
    type: 'brandResources',
  },
  { brand: 'Figma', href: 'https://www.figma.com/files/brand/', type: 'brandResources' },
  { brand: 'Framer', href: 'https://www.framer.com/', type: 'website' },
  { brand: 'Gemini', href: 'https://gemini.google.com/', type: 'website' },
  { brand: 'GitHub', href: 'https://github.com/logos', type: 'logosAndUsage' },
  {
    brand: 'GitLab',
    href: 'https://about.gitlab.com/press/press-kit/',
    type: 'pressKit',
  },
  {
    brand: 'Google',
    href: 'https://developers.google.com/identity/branding-guidelines',
    type: 'signInBrandingGuidelines',
  },
  {
    brand: 'Kubernetes',
    href: 'https://www.cncf.io/brand-guidelines/',
    type: 'cncfBrandGuidelines',
  },
  { brand: 'LinkedIn', href: 'https://brand.linkedin.com/', type: 'brandGuidelines' },
  {
    brand: 'Mastercard',
    href: 'https://brand.mastercard.com/brandcenter.html',
    type: 'brandCenter',
  },
  {
    brand: 'Microsoft',
    href: 'https://www.microsoft.com/en-us/legal/intellectualproperty/trademarks',
    type: 'trademarkAndBrandGuidelines',
  },
  {
    brand: 'MongoDB',
    href: 'https://www.mongodb.com/brand-resources',
    type: 'brandResources',
  },
  {
    brand: 'Netlify',
    href: 'https://www.netlify.com/branding/',
    type: 'brandingGuidelines',
  },
  {
    brand: 'Node.js',
    href: 'https://nodejs.org/en/about/branding',
    type: 'brandingGuidelines',
  },
  { brand: 'Notion', href: 'https://www.notion.so/brand', type: 'brandResources' },
  {
    brand: 'npm',
    href: 'https://www.npmjs.com/policies/logos-and-usage',
    type: 'logosAndUsagePolicy',
  },
  {
    brand: 'PayPal',
    href: 'https://www.paypal.com/us/webapps/mpp/logo-center',
    type: 'logoCenter',
  },
  {
    brand: 'Pinterest',
    href: 'https://business.pinterest.com/en/pinterest-brand-guidelines/',
    type: 'brandGuidelines',
  },
  {
    brand: 'Python',
    href: 'https://www.python.org/community/logos/',
    type: 'logoAndUsage',
  },
  { brand: 'React', href: 'https://react.dev/', type: 'website' },
  { brand: 'Reddit', href: 'https://www.redditinc.com/brand', type: 'brandGuidelines' },
  {
    brand: 'Shopify',
    href: 'https://www.shopify.com/brand-assets',
    type: 'brandAssets',
  },
  { brand: 'Slack', href: 'https://slack.com/media-kit', type: 'mediaKit' },
  {
    brand: 'Spotify',
    href: 'https://developer.spotify.com/documentation/design',
    type: 'designGuidelines',
  },
  {
    brand: 'Stripe',
    href: 'https://stripe.com/newsroom/brand-assets',
    type: 'brandAssets',
  },
  {
    brand: 'Svelte',
    href: 'https://github.com/sveltejs/branding',
    type: 'brandAssets',
  },
  { brand: 'Tailwind CSS', href: 'https://tailwindcss.com/brand', type: 'brandAssets' },
  { brand: 'Telegram', href: 'https://telegram.org/', type: 'website' },
  {
    brand: 'Threads',
    href: 'https://about.meta.com/brand/resources/instagram/threads/',
    type: 'brandResources',
  },
  { brand: 'TikTok', href: 'https://www.tiktok.com/', type: 'website' },
  { brand: 'Twitch', href: 'https://brand.twitch.tv/', type: 'brandGuidelines' },
  {
    brand: 'Vercel',
    href: 'https://vercel.com/design/brands',
    type: 'brandResources',
  },
  { brand: 'Vue.js', href: 'https://github.com/vuejs/art', type: 'brandAssets' },
  {
    brand: 'WhatsApp',
    href: 'https://about.meta.com/brand/resources/whatsapp/whatsapp-brand/',
    type: 'brandResources',
  },
  {
    brand: 'WordPress',
    href: 'https://wordpress.org/about/logos/',
    type: 'logosAndGraphics',
  },
  {
    brand: 'X (Twitter)',
    href: 'https://about.x.com/en/who-we-are/brand-toolkit',
    type: 'brandToolkit',
  },
  {
    brand: 'YouTube',
    href: 'https://www.youtube.com/howyoutubeworks/resources/brand-resources/',
    type: 'brandResources',
  },
];
