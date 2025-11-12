// Composable (shared global state) to manage caught Pokémon state using localStorage
export type CaughtMap = Record<string, true>

export const useCaughtPokemon = () => {
    const caught = useState<CaughtMap>('caught', () => ({}))

    onMounted(() => { // Load once on client
        try {
            const raw = localStorage.getItem('caught') // Check localStorage for previously caught Pokémon
            if (raw) caught.value = JSON.parse(raw) // If possible, load caught Pokémon from localStorage in JSON format
        } catch {}
    });

    watch(caught, v => localStorage.setItem('caught', JSON.stringify(v)), { deep: true }); // When caught value changes, save to localStorage

    const toggleCaught = (name: string) => { // Toggle caught status for a given Pokémon name
        if (caught.value[name]) delete caught.value[name]
        else caught.value[name] = true
    }

    const isCaught = (name: string) => !!caught.value[name] // Check if a given Pokémon name has been caught

    return { caught, toggleCaught, isCaught }
}