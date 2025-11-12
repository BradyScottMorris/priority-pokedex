<!-- The main/default layout for all pages within the app -->
<template>
    <div>
        <AppBar/> <!-- Imported from components/AppBar.vue -->
        <main>
            <slot />
        </main>
    </div>
</template>