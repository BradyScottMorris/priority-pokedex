// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['@/assets/css/main.css'],
    app: {
        head: {
            title: 'Pokédex – Priority Dispatch',
            link: [
                { rel: 'icon', type: 'image/png', href: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png' },
            ],
            meta: [
                { name: 'viewport', content: 'width=device-width, initial-scale=1' },
                { name: 'description', content: 'A simple Nuxt 3 Pokédex assessment app.' }
            ]
        }
    },
    runtimeConfig: {
        public: {
            pokeApiBase: 'https://pokeapi.co/api/v2'
        }
    }
})
