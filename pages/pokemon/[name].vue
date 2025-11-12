<!-- Pokemon profile page component that displays the details of the selected pokemon and allows the user to 'catch it' -->
<template>

    <div class="page">
        <NuxtLink to="/" class="back">← Back</NuxtLink> <!-- Navigate back to the Home/Landing Page -->

        <div v-if="status === 'pending'">Loading…</div>
        <div v-else-if="error">Could not load this Pokémon.</div>

        <article v-else :class="!isCaught(data!.name) ? 'pokemon-card' : 'pokemon-card-captured'"> <!-- Different styling if the Pokémon is caught -->
            <header class="card-header">
                <h2 class="pokemon-name">{{ data!.name }}</h2>
                <!-- Clickable Poké Ball image to 'catch' the pokemon -->
                <img
                    src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png"
                    alt="Poké Ball"
                    class="pokeball"
                    :class="{ spinning: spin, pulsing: pulse }"
                    @click.stop="onPokeballClick(data!.name)"
                />
                <!-- Pop-ups (one per click), positioned near the Poké Ball -->
                <span v-for="b in bursts" :key="b.id" class="catch-toast">{{ isCaught(data!.name) ? 'Gotta Catch ’em All!' : 'Oh No! Your Pokémon Escaped!' }}</span>
            </header>

            <div class="card-image">
                <img :src="data!.art" :alt="data!.name" />
            </div>

            <section class="card-info">
                <!-- Display the details of the pokemon -->
                <p><strong>Is Caught:</strong> {{ isCaught(data!.name) ? 'Yes' : 'No' }}</p> <!-- Secondary styling to easily see if the Pokémon is caught -->
                <p><strong>Height:</strong> {{ data!.height }}</p>
                <p><strong>Weight:</strong> {{ data!.weight }}</p>
                <p><strong>Abilities:</strong> {{ data!.abilities }}</p>
            </section>
        </article>
    </div>
</template>

<script setup lang="ts">
    const spin = ref(false); // Value to control the spinning animation of the Poké Ball
    const pulse = computed(() => { // Value to control the pulsing animation of the Poké Ball, ** only active when the Pokémon is not caught **
        if (!data.value) return false;
        return !isCaught(data.value.name);
    });
    const bursts = ref<{ id: number }[]>([]); // Array to hold the pop-up burst notifications when catching/escaping Pokémon

    const { isCaught, toggleCaught } = useCaughtPokemon(); // Composable to check caught Pokémon state and toggle it

    interface Detail { // Format of the data returned by type from the PokéAPI
        name:string
        height:number
        weight:number
        abilities:string
        art:string
    }
    const route = useRoute() // Get the route to access the router params
    const name = route.params.name as string // Get the 'name' param from the route as a string

    // Asyncronously fetch the data from the API, by pokemon name, and save to formatted Detail interface object as 'data', with 'status' and 'error' handling
    const { data, status, error } = await useAsyncData(`pokemon:${name}`, () =>
        $fetch<Detail>(`/api/pokemon/${name}`)
    );

    function onPokeballClick(pokemonName: string) { // Function to handle the Poké Ball click event to catch/uncatch the Pokémon
        spin.value = isCaught(pokemonName) ? false : !spin.value; // Allow/Disable spinning based on caught state

        toggleCaught(pokemonName); // Toggle caught state

        // Display a pop-up burst that auto-removes after the animation
        const id = Date.now() + Math.floor(Math.random() * 1000); // unique ID for each burst
        bursts.value.push({ id });
        setTimeout(() => { // Remove the burst after animation duration
            bursts.value = bursts.value.filter(b => b.id !== id);
        }, 1800);
    }
</script>

<style scoped>
    .page {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 2rem;
    }

    .back {
        justify-self: flex-start;
        align-self: flex-start;
        margin-bottom: 2rem;
        color: black;
        text-decoration: none;
        font-size: large;
    }
    .back:hover {
        text-decoration: underline;
    }

    .pokemon-card {
        position: relative;
        width: 320px;
        background-color: #3c5aa6;
        border: 8px solid #ffcb05;
        border-radius: 18px;
        box-shadow: 0 8px 20px rgba(0,0,0,0.25);
        padding: 0.75rem;
        text-align: center;
        font-family: 'Roboto', sans-serif;
    }
    .pokemon-card-captured {
        position: relative;
        width: 320px;
        border: 8px solid #ffcb05;
        border-radius: 18px;
        box-shadow: 0 8px 20px rgba(0,0,0,0.25);
        padding: 0.75rem;
        text-align: center;
        font-family: 'Roboto', sans-serif;
    }
    /* Add a gradient background to a captured card */
    .pokemon-card-captured::before {
        content: "";
        position:absolute; inset:-2px;
        background: conic-gradient(from 0deg,
            #f87171, #facc15, #34d399, #60a5fa, #a78bfa, #f472b6, #f87171);
        filter: blur(6px); opacity:.35;
        z-index: 0;
    }
    /* Place the content on top of the gradient */
    .pokemon-card-captured > * { position: relative; z-index: 1; }

    .card-header {
        position: relative;
        display: flex;
        justify-content: space-between;
        align-items: center;
    }

    .pokemon-name {
        text-transform: capitalize;
        color: #0a0f1a;
        background-color: #e2e8f0;
        border: 2px solid #ffcb05;
        padding: 0.25rem;
        padding-left: 1rem;
        padding-right: 1rem;
        border-radius: 10px;
        font-weight: 600;
        font-size: 25px;
    }

    .pokeball {
        width: 50px;
        height: 50px;
        object-fit: contain;
        filter: drop-shadow(0 0 2px rgba(0,0,0,0.3));
    }
    .pulsing {
        animation: pulse 1s infinite forwards;
    }
    @keyframes pulse {
        0%   { transform: scale(1); }
        25%  { transform: scale(1.25); }
        50%  { transform: scale(1.50); }
        75%  { transform: scale(1.25); }
        100% { transform: scale(1); }
    }

    .pokeball:hover {
        cursor: pointer;
    }

    .catch-toast {
        position: absolute;
        right: 56px; /* near the Poké Ball (tweak to taste) */
        top: -8px; /* slightly above the header baseline */
        padding: .25rem .6rem;
        border: 2px solid #1d4ed8;
        border-radius: 9999px;
        background: #ffcb05;
        color: #0a0f1a;
        font-weight: 900;
        font-size: .8rem;
        white-space: nowrap;
        pointer-events: none;
        filter: drop-shadow(0 2px 4px rgba(0,0,0,.35));
        animation: pop-fade 1.8s ease-out forwards;
    }
    @keyframes pop-fade {
        0%   { transform: scale(.85); opacity: 0; }
        12%  { transform: scale(1);   opacity: 1; }
        60%  { transform: scale(1.15); opacity: .95; }
        100% { transform: scale(1.25) translateY(-10px); opacity: 0; }
    }
    .spinning {
        animation: spin 1s linear;
    }
    @keyframes spin {
        from { transform: rotate(0deg); } to { transform: rotate(360deg); }
    }

    .card-image {
        background: #e2e8f0;
        border: 2px solid #ffcb05; /* yellow outline */
        border-radius: 10px;
        padding: 1rem;
        margin-bottom: 1rem;
        display: flex;
        justify-content: center;
        align-items: center;
    }
    .card-image img {
        width: 100%;
        max-width: 200px;
        object-fit: contain;
    }

    .card-info {
        background: #e2e8f0;
        border: 2px solid #ffcb05; /* yellow outline */
        border-radius: 8px;
        padding: 0.75rem;
        text-align: left;
        font-size: 0.95rem;
        line-height: 1.4;
    }
    .card-info strong {
        color: #0a0f1a;
    }
</style>