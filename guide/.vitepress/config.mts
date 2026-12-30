// VitePress site for the Kybrd user guide. The Markdown pages in docs/guide are the source.
// No imports on purpose: the config is a plain object, so it works wherever vitepress is installed.

// GitHub-style heading anchors ("Case & Format" -> "case--format"), so the links written for
// GitHub keep working on the site.
function githubSlug(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s_-]/gu, '')
    .replace(/\s/g, '-')
}

const g = (text: string, link: string) => ({ text, link })

// npm run build:site passes --base. That copy is served as plain files by the RayyLabs website, so
// it keeps the .html in its links: they work on any static host without rewrite rules.
const siteBuild = process.argv.includes('--base')

export default {
  lang: 'en-US',
  title: 'Kybrd User Guide',
  description: 'Everything Kybrd can do: typing, text expansion, clipboard, themes, smart tools and AI.',
  cleanUrls: !siteBuild,
  // The site build (npm run build:site) passes --base /kybrd/guide/ and writes into the RayyLabs
  // website, so the guide is served at www.rayylabs.com/kybrd/guide/.
  head: [
    ['link', { rel: 'icon', type: 'image/png', href: 'https://www.rayylabs.com/assets/kybrd.png' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    [
      'link',
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Schibsted+Grotesk:wght@400;500;600;700&display=swap'
      }
    ]
  ],
  lastUpdated: false,
  // README.md is the guide's index on GitHub; on the site it is the home page.
  rewrites: { 'README.md': 'index.md' },
  markdown: {
    anchor: { slugify: githubSlug }
  },
  themeConfig: {
    siteTitle: 'Kybrd Guide',
    search: { provider: 'local' },
    outline: { level: [2, 3], label: 'On this page' },
    nav: [
      g('Getting Started', '/getting-started'),
      g('Pro vs Free', '/pro-and-free'),
      g('Upgrade', '/support-about/upgrade-to-pro'),
      { text: 'Kybrd', link: 'https://www.rayylabs.com/kybrd/', target: '_self' }
    ],
    sidebar: [
      {
        text: 'Getting Started',
        items: [g('Overview', '/'), g('Getting Started', '/getting-started'), g('Pro vs Free', '/pro-and-free')]
      },
      {
        text: 'Expansions & Clipboard',
        collapsed: false,
        items: [
          g('Text Expansion', '/expansions-clipboard/text-expansion'),
          g('Image Expansion', '/expansions-clipboard/image-expansion'),
          g('Clipboard Manager', '/expansions-clipboard/clipboard-manager'),
          g('Emojis & Emoticons', '/expansions-clipboard/emojis-and-emoticons')
        ]
      },
      {
        text: 'Typing & Input',
        collapsed: false,
        items: [
          g('Languages & Layouts', '/typing-input/languages-and-layouts'),
          g('Typing & Gestures', '/typing-input/typing-and-gestures'),
          g('Automatic Corrections', '/typing-input/automatic-corrections'),
          g('Suggestions & Personal Dictionary', '/typing-input/suggestions-and-personal-dictionary'),
          g('Voice Typing', '/typing-input/voice-typing')
        ]
      },
      {
        text: 'Keyboard Look & Feel',
        collapsed: true,
        items: [
          g('Themes', '/look-and-feel/themes'),
          g('Effects & Animations', '/look-and-feel/effects-and-animations'),
          g('Voice Typing Style', '/look-and-feel/voice-typing-style'),
          g('Typography & Key Hints', '/look-and-feel/typography-and-key-hints'),
          g('Sound & Vibration', '/look-and-feel/sound-and-vibration'),
          g('Height & Sizing', '/look-and-feel/height-and-sizing'),
          g('Key Rows & Functions', '/look-and-feel/key-rows-and-functions'),
          g('Toolbar & Suggestion Strip', '/look-and-feel/toolbar-and-suggestion-strip'),
          g('Secondary Bar & Arrows', '/look-and-feel/secondary-bar-and-arrows'),
          g('Keyboard Tools Panel', '/look-and-feel/keyboard-tools-panel')
        ]
      },
      {
        text: 'Smart Tools & AI',
        collapsed: true,
        items: [
          g('Writing Tools (AI)', '/smart-tools/writing-tools'),
          g('Instant Translate', '/smart-tools/instant-translate'),
          g('Math Calculation', '/smart-tools/math-calculation'),
          g('Currency Exchange', '/smart-tools/currency-exchange'),
          g('Unit Conversion', '/smart-tools/unit-conversion'),
          g('Web Search', '/smart-tools/web-search'),
          g('App Shortcuts', '/smart-tools/app-shortcuts'),
          g('Quick Messages', '/smart-tools/quick-messages'),
          g('Contacts & Calling', '/smart-tools/contacts-and-calling'),
          g('Date & Time', '/smart-tools/date-and-time'),
          g('Alarm & Timer', '/smart-tools/alarm-and-timer'),
          g('Reminders', '/smart-tools/reminders'),
          g('Location Sharing', '/smart-tools/location-sharing'),
          g('QR Codes', '/smart-tools/qr-codes'),
          g('Type on Another Device', '/smart-tools/type-on-another-device'),
          g('Dictionary', '/smart-tools/dictionary'),
          g('Wikipedia', '/smart-tools/wikipedia')
        ]
      },
      {
        text: 'Using the Keyboard',
        items: [g('Keyboard Tools & Panels', '/using-the-keyboard/tools-and-panels')]
      },
      {
        text: 'Data & Privacy',
        collapsed: true,
        items: [
          g('Backup & Restore', '/data-privacy/backup-and-restore'),
          g('Usage Statistics', '/data-privacy/usage-statistics'),
          g('App Permissions', '/data-privacy/app-permissions'),
          g('Crash reports', '/data-privacy/crash-reports')
        ]
      },
      {
        text: 'Support & About',
        collapsed: true,
        items: [
          g('Support & About', '/support-about/support-and-about'),
          g('Upgrade to Pro', '/support-about/upgrade-to-pro')
        ]
      }
    ],
    footer: {
      message: 'Kybrd keyboard for Android',
      copyright: '<a href="https://www.rayylabs.com/kybrd/policy/">Privacy Policy</a>'
    },
    docFooter: { prev: 'Previous', next: 'Next' }
  }
}
