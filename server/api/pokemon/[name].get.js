// Server API endpoint to get a single Pokémon by name
export default defineEventHandler(async (event) => {
    const name = getRouterParam(event, 'name') // Get the Pokémon name from the route parameter
    const config = useRuntimeConfig(event) // Access to runtime config variables in nuxt.config.ts
    const base = config.public.pokeApiBase // Base URL for the PokéAPI
    const data = await $fetch(`${base}/pokemon/${name.toLowerCase()}`) // Fetch Pokémon data by name, converted to lowercase to ensure consistency

    const cap = (s) => s ? s.charAt(0).toUpperCase() + s.slice(1) : s // Helper function to capitalize the first letter of a string
    const abilities = data.abilities.map(a => cap(a.ability.name)).join(', ') // Format abilities as list of capitalized names separated by commas

    setHeader(event, 'Cache-Control', 'public, max-age=300') // Cache response for 5 minutes to reduce calls to/load on the PokéAPI
    return {
        name: data.name,
        height: data.height,
        weight: data.weight,
        abilities,
        art: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${data.id}.png`
    }
})