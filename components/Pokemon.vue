<!-- Pokemon component that displays the filtered list of pokemon on the Home/Landing Page -->
<template>
    <!-- NuxtLink to open the pokemon/[name].vue (pokemon profile) page, passing the name of the pokemon as a router param -->
    <NuxtLink :to="`/pokemon/${pokemon.name}`" class="card" :aria-label="`Open ${pokemon.name}`">
        <div class="row">
            <span class="name">{{ pokemon.name }}</span>
            <!-- Image of the Poké Ball if the pokemon is caught -->
            <img v-if="isCaught(pokemon.name)" src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png" alt="Poké Ball" class="pokeball"/>
        </div>
        <figure class="thumb">
            <img :src="pokemon.thumb" :alt="pokemon.name" />
        </figure>
    </NuxtLink>
</template>

<script setup lang="ts">
    interface PokemonItem { // Format of the typed data passed as prop
        id: number
        name: string
        thumb: string
    }
    const props = defineProps<{ pokemon: PokemonItem }>(); // Prop to receive the pokemon data from parent component index.vue (Home/Landing Page)

    const { isCaught } = useCaughtPokemon(); // Composable to check caught Pokémon state
</script>

<style scoped>
    .card {
        border: 2px solid #3c5aa6;
        border-radius: 10px;
        padding: 0.75rem;
        text-decoration: none;
    }
    .row {
        display: flex;
        justify-content: space-between;
        align-items: center;
    }
    .name {
        text-transform: capitalize; /* Capitalize the name */
        color: #0a0f1a;
        margin-left: 1rem;
        font-weight: 600;
        font-size: 20px;
    }
    .pokeball {
        width: 20px;
        height: 20px;
        object-fit: contain;
        filter: drop-shadow(0 0 2px rgba(0,0,0,0.3));
    }
    .thumb {
        display: grid;
        place-items: center;
        background: #3c5aa6;
        border: 5px solid #ffcb05;
        border-radius: 10px;
        padding: .5rem;
    }
    .thumb img {
        width: 100%;
        height: 120px;
        object-fit: contain;
    }
</style>