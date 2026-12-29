import { defineConfig } from 'vitepress'

const DISCORD = 'https://discord.gg/qxJKQEx7hN'

export default defineConfig({
  title: 'Tairidle Wiki',
  description: 'Community wiki for Tairidle, the Pokémon idle game',
  lang: 'en-US',
  lastUpdated: true,

  themeConfig: {
    logo: '/favicon.svg',
    siteTitle: 'Tairidle Wiki',

    nav: [
      { text: 'Play', link: 'https://tairidle.com' },
      { text: 'Discord', link: DISCORD },
    ],

    sidebar: [
      {
        text: 'Start Here',
        items: [
          { text: 'Home', link: '/' },
          { text: 'Getting Started', link: '/getting-started' },
          { text: 'Offline Progress', link: '/offline' },
        ],
      },
      {
        text: 'Pokémon',
        items: [
          { text: 'Encounters and Locations', link: '/encounters' },
          { text: 'Special Evolution Methods', link: '/evolution' },
          { text: 'Ability Field Effects', link: '/ability_field_effects' },
          { text: 'Shinies and Variants', link: '/shinies' },
          { text: 'Chromas', link: '/chroma' },
          { text: 'Breeding (Day Care)', link: '/breeding' },
        ],
      },
      {
        text: 'Items',
        items: [
          { text: 'TM Locations', link: '/tms' },
          { text: 'Shop Items Locations', link: '/shop' },
          { text: 'Held Items and Mega Evolution', link: '/held-items' },
          { text: 'Incense (Apothecary)', link: '/incense' },
        ],
      },
      {
        text: 'Places and Activities',
        items: [
          { text: 'Bikes and Mission Stamps', link: '/bikes' },
          { text: 'Game Corner', link: '/game-corner' },
          { text: 'Battle Tower', link: '/battle-tower' },
          { text: 'Trading', link: '/trading' },
          { text: 'Ruins Riddles', link: '/riddles' },
        ],
      },
      {
        text: 'Meta',
        items: [
          { text: 'Contributing', link: '/contributing' },
        ],
      },
    ],

    search: { provider: 'local' },

    socialLinks: [
      { icon: 'discord', link: DISCORD },
    ],

    footer: {
      message: 'Tairidle is a fan-made Pokémon idle game.',
    },

    editLink: {
      pattern: 'https://github.com/Wapbamboogie/tairidle-wiki/edit/main/:path',
      text: 'Edit this page on GitHub',
    },
  },

  head: [
    ['link', { rel: 'icon', href: '/favicon.svg' }],
  ],
})
