<!-- Home/Landing Page -->
<template>
    <div>
        <header>
            <div class="div-header">
                <h1>Select a Pokémon to Learn More and Try to Catch 'em All!</h1>
            </div>
            <div class="caught-filter">
                <span>Click to Filter by Caught Pokémon</span>
                <span>-</span>
                <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png" alt="Poké Ball" class="pokeball" @click.stop="onlyCaught = !onlyCaught"/>
            </div>
            <div class="search-bar">
                <SearchBar v-model="q" />
            </div>
        </header>

        <main class="main">
            <div v-if="!data">
                <h2 v-if="status === 'pending'">Loading Pokémon…</h2>
                <h2 v-else-if="error">Could not load Pokémon. Please try again.</h2>
            </div>

            <div v-else-if="data && (filtered.length === 0)">
                <h2 class="center-text">No Pokémon to Show.</h2>
            </div>
            
            <div v-else class="grid">
                <Pokemon v-for="p in filtered" :key="p.id" :pokemon="p" />
            </div>
        </main>
    </div>
</template>

<script setup lang="ts">
    interface PokemonItem { // Format of the data returned by type from the PokéAPI
        id: number
        name: string
        thumb: string
    }

    // Asyncronously fetch the data from the API and save to formatted PokemonItem interface object array as 'data', with 'status' and 'error' handling
    const { data, status, error } = await useAsyncData('pokemon:list', () =>
        $fetch<{ results: PokemonItem[] }>('/api/pokemon?limit=60')
    );

    const q = ref(''); // Model for the search input
    const onlyCaught = ref(false); // Model for the "only show caught Pokémon" filter
    const { caught, isCaught } = useCaughtPokemon(); // Composable to check caught Pokémon state
    console.log('Caught Pokémon:', caught.value);

    const list = computed(() => data.value?.results ?? []) // Save the Pokémon to list when data is available
    const filtered = computed(() => {
        const needle = q.value.trim().toLowerCase() // Normalize the search input value
        return list.value.filter(p => { // Filter the list based on search input and caught state
            const byName = !needle || p.name.toLowerCase().includes(needle);
            const byCaught = onlyCaught.value ? isCaught(p.name) : true;
            return byName && byCaught;
        });
    });

    watch(q, (val) => { // Update the URL query parameter '?q=' each time the search input changes
        const route = useRoute()
        const router = useRouter()
        const params = new URLSearchParams(route.query as Record<string, string>) // Keep search in the URL so refresh/back works
        if (val) params.set('q', val); else params.delete('q')
        router.replace({ query: Object.fromEntries(params.entries()) })
    }, { flush: 'post' });

    onMounted(() => { // Initialize q from '?q=' if present
        const route = useRoute()
        const initial = typeof route.query.q === 'string' ? route.query.q : ''
        if (initial) q.value = initial
    });
</script>


<style scoped>
    .div-header {
        margin-top: 2rem;
        text-align: center;
        color: #ffcb05; /* Color the text - Pokémon yellow */
        -webkit-text-stroke: 8px #3c5aa6; /* Outline the text - Pokémon dark blue */
        paint-order: stroke fill; /* Apply the outline before the text */
    }

    .caught-filter {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
    }

    .caught-filter span {
        font-size: 15px;
        font-weight: 900;
        text-decoration: none;
        color: #ffcb05; /* Color the text Pokémon yellow */
        -webkit-text-stroke: 6px #3c5aa6; /* Outline the text Pokémon dark blue */
        paint-order: stroke fill; /* Apply the outline before the text */
    }

    .pokeball {
        width: 50px;
        height: 50px;
        object-fit: contain;
        filter: drop-shadow(0 0 2px rgba(0,0,0,0.3));
    }

    .pokeball:hover {
        cursor: pointer;
    }

    .search-bar {
        display: flex;
        justify-content: center;
        margin-top: 2rem;
    }
    .main {
        display: flex;
        justify-content: center;
        align-items: center;
        margin-top: 2rem;
        text-align: center;
    }
    .grid {
        display: grid;
        grid-template-columns: repeat(1, minmax(0, 1fr));
        gap: 1rem;
    }

    /* Media Queries - for different screen sizes */
    @media (min-width: 640px) {
        .grid {
            grid-template-columns: repeat(2, 1fr);
        }
    }
    @media (min-width: 960px) {
        .grid {
            grid-template-columns: repeat(3, 1fr);
        }
    }
    @media (min-width: 1200px) {
        .grid {
            grid-template-columns: repeat(4, 1fr);
        }
    }
</style>