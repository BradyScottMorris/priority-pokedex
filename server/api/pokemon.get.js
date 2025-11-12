// Server API endpoint to get a list of Pokémon
export default defineEventHandler(async (event) => {
    const query = getQuery(event) // Get query parameters from client side
    const limit = Number(query.limit ?? 60) // Amount of Pokémon to get per reqest, 60 by default
    const offset = Number(query.offset ?? 0) // Can be used for pagination. Next Pokémon start at, 0 by default

    const config = useRuntimeConfig(event) // Access to runtime config variables in nuxt.config.ts
    const base = config.public.pokeApiBase // Base URL for the PokéAPI
    const res = await $fetch(`${base}/pokemon?limit=${limit}&offset=${offset}`)

    const idFromUrl = (url) => { // Helper function to extract Pokémon ID from its URL
        const parts = url.split('/').filter(Boolean) // Split URL into parts and filter out empty strings
        return Number(parts[parts.length - 1]) // The last part is the ID
    }

    const results = res.results.map((p) => { // Map over each Pokémon in the results and format the data to return only ID, name and thumbnail
        const id = idFromUrl(p.url);
        return {
            id,
            name: p.name,
            thumb: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${id}.svg`,
        }
    })

    setHeader(event, 'Cache-Control', 'public, max-age=300') // Cache response for 5 minutes to reduce calls to/load on the PokéAPI
    return { results }
})