<template>
   <section class="flex flex-column justify-center sticky top-0 app-header">
      <nav>
         <NuxtLink
            v-for="link in links"
            :key="link.text"
            active-class="active"
            :aria-disabled="isActive(link.path)"
            class="mr-3 font-light text-primary app-header_link"
            :class="{ disabled: isActive(link.path) }"
            :to="link.path"
            @click="handleClick($event, link.path)"
         >
            {{ link.text }}
         </NuxtLink>
      </nav>
   </section>
</template>

<script lang="ts">
   export default {
      name: 'AppHeader',
      data() {
         return {
            links: [
               { text: 'Home', path: '/' },
               { text: 'Page 1', path: 'page-1' },
               { text: 'Page 2', path: 'page-2' },
               { text: 'Page 3', path: 'page-3' },
               { text: 'Contact', path: 'contact' },
            ],
         };
      },
      methods: {
         handleClick(event: Event, path: string) {
            if (this.isActive(path)) {
               event.preventDefault();
            }
         },
         isActive(path: string) {
            return this.$route.path === path || this.$route.path === `/${path}`;
         },
      },
   };
</script>

<style src="./AppHeader.css"></style>
