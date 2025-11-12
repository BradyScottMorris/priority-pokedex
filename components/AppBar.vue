<!-- App Bar component displayed on screen -->
<template>
    <header class="appbar">
        <nav class="nav">
            <NuxtLink to="/" class="brand">Pokédex</NuxtLink>
        </nav>
    </header>
</template>

<style scoped>
    .appbar {
        position: sticky;
        background: #c85048;
        border-bottom: 1px solid #1f2937;
        border-radius: 10px;
    }
    .nav {
        max-width: 100%;
        margin: 0 auto;
        padding: 0.75rem 1rem;
        display: flex;
        align-items: center;
        justify-content: space-between;
    }
    .brand {
        font-size: 35px;
        font-weight: 900;
        text-decoration: none;
        color: #ffcb05; /* Color the text Pokémon yellow */
        -webkit-text-stroke: 8px #3c5aa6; /* Outline the text Pokémon dark blue */
        paint-order: stroke fill; /* Apply the outline before the text */
    }
</style>
