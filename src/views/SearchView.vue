<script lang="ts" setup>
import {IonBackButton, IonButtons, IonPage, IonSearchbar, IonTitle, IonToolbar, onIonViewDidEnter} from "@ionic/vue";

import {chevronBack} from "ionicons/icons";
import {ref} from "vue";

import EntityList from "@/components/EntityList.vue";

const searchQuery = ref('');

const searchBar = ref();

onIonViewDidEnter(() => {
  requestAnimationFrame(() => {
    searchBar.value.$el.setFocus();
  })
})

// Dummy entity list
const entityList = [
  {
    id: 1,
    avatar: 'https://via.placeholder.com/150',
    title: 'John Doe',
    heading: 'Investor',
    description: 'Investor in 5 startups',
  },
  {
    id: 2,
    avatar: 'https://via.placeholder.com/150',
    title: 'Jane Doe',
    heading: 'Startup',
    description: 'Founder of XYZ',
  },
  {
    id: 3,
    avatar: 'https://via.placeholder.com/150',
    title: 'John Doe',
    heading: 'Investor',
    description: 'Investor in 5 startups',
  },
  {
    id: 4,
    avatar: 'https://via.placeholder.com/150',
    title: 'Jane Doe',
    heading: 'Startup',
    description: 'Founder of XYZ',
  },
];

</script>

<template>
  <!--Search Page-->
  <ion-page>
    <ion-header>
      <ion-toolbar class="p-1">
        <ion-buttons slot="start">
          <ion-back-button :icon="chevronBack" default-href="#" text=""></ion-back-button>
        </ion-buttons>
        <ion-title>Search</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content>
      <ion-searchbar ref="searchBar" v-model="searchQuery" placeholder="Search"></ion-searchbar>
      <EntityList :items="entityList"/>
    </ion-content>
  </ion-page>
</template>
