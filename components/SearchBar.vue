<!-- Search Bar component displayed on screen -->
<template>
    <label class="sr-only" for="q">Search Pokémon</label>
    <input
        id="q"
        class="search"
        type="search"
        v-model="model"
        placeholder="Search Pokémon by name…"
        autocomplete="off"
        spellcheck="false"
    />
</template>

<script setup lang="ts">
    const model = defineModel<string>({ default: '' }) // v-model from parent component to show what the user has typed, default to empty string
</script>

<style scoped>
    .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip: rect(0 0 0 0);
        white-space: nowrap;
        clip-path: inset(50%);
    }
    .search { 
        width: 100%;
        padding: .7rem .9rem;
        border-radius: 10px;
        border: 2px solid #3c5aa6;
        background: white;
        color: black;
    }
    .search:focus {
        outline: none;
        border-color: #1d4ed8;
    }

    /* Media Queries - for different screen sizes */
    @media (min-width: 640px) { 
        .search {
            width: 30%;
            padding: .7rem .9rem;
            border-radius: 10px;
            border: 2px solid #3c5aa6;
            background: white;
            color: black;
        }
    }
    @media (min-width: 960px) {
        .search {
            width: 30%;
            padding: .7rem .9rem;
            border-radius: 10px;
            border: 2px solid #3c5aa6;
            background: white;
            color: black;
        }
     }
    @media (min-width: 1200px) { .search {
            width: 20%;
            padding: .7rem .9rem;
            border-radius: 10px;
            border: 2px solid #3c5aa6;
            background: white;
            color: black;
        }
    }
</style>