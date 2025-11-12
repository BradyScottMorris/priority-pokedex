# Priority Dispatch - Pokémon Assessment

This project was created as part of a technical coding assessment for Priority Dispatch. It’s a simple Pokédex web app built with Nuxt 3, TypeScript and Vue, using data from the PokéAPI.

## Setup

Make sure to install dependencies:

```bash
# npm
npm install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev
```
### 🚀 Features
* Displays a list of 60 clickable Pokémon with names and thumbnails
* Search filter to limit results by name
* Individual Pokémon detail page showing height, weight and abilities
* Local “catch” system with Poké Ball animations and persistent state
* Bonus filter to show caught Pokémon

### 🛠️ Tech Stack
* Nuxt 3 (Vue 3 + Vite)
* TypeScript & JavaScript
* PokéAPI
* LocalStorage for persistence
* Custom CSS

### 📁 Project Structure
```
.
├─ server/
│  └─ api/           → backend endpoints for PokéAPI fetches
├─ components/       → reusable UI components (e.g. PokemonCard)
├─ pages/            → app routes (index, [name].vue)
├─ composables/      → shared logic (e.g. useCaughtPokemon)
└─ assets/
   └─ css/           → global styles
```

### 💡 Notes

* Built and tested using Node v22.18.0
* API base configured via runtimeConfig.public.pokeApiBase
* No external styling frameworks (Tailwind/Bootstrap) were used