<template>
   <section class="bottom-0 fixed left-0 w-full app-footer">
      <div class="flex flex-row items-center justify-between app-footer_container">
         <div class="app-footer_socials">
            <NuxtLink
               v-for="link in links"
               :key="link.iconName"
               class="cursor-pointer mr-3 app-footer_icon"
               external
               :to="`https://www.${link.iconName.split(':')[1]}.com/${link.path}`"
            >
               <Icon :name="link.iconName" size="1.75em" />
            </NuxtLink>
         </div>
         <div class="app-footer_copyright">&copy; {{ currentYear }} Metal Gabe</div>
      </div>
   </section>
</template>

<script lang="ts">
   export default {
      name: 'AppFooter',
      data() {
         return {
            links: [
               { iconName: 'uil:instagram', path: '' },
               { iconName: 'uil:youtube', path: '' },
            ],
         };
      },
      computed: {
         currentYear() {
            return new Date().getFullYear();
         },
      },
   };
</script>

<style src="./AppFooter.css"></style>
