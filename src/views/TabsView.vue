<script lang="ts" setup>
import {IonIcon, IonLabel, IonPage, IonRouterOutlet, IonTabBar, IonTabButton, IonTabs} from '@ionic/vue';
import {discOutline, homeOutline, locationOutline, peopleOutline, scanOutline} from 'ionicons/icons';
import SideMenu from "@/components/SideMenu.vue";
</script>

<template>
  <ion-page>
    <ion-tabs>
      <side-menu/>
      <ion-router-outlet id="main-content"></ion-router-outlet>
      <ion-tab-bar slot="bottom">
        <ion-tab-button href="/tabs/home" tab="home">
          <ion-icon aria-hidden="true" :icon="homeOutline" />
          <ion-label>Home</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="group" href="/tabs/group">
          <ion-icon aria-hidden="true" :icon="peopleOutline" />
          <ion-label>My Group</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="home" href="/tabs/home">
          <ion-icon aria-hidden="true" :icon="scanOutline" />
          <ion-label>Scan QR</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="roadmap" href="/tabs/roadmap">
          <ion-icon aria-hidden="true" :icon="locationOutline" />
          <ion-label>Roadmap</ion-label>
        </ion-tab-button>

        <ion-tab-button href="/tabs/startups" tab="startups">
          <ion-icon aria-hidden="true" :icon="discOutline" />
          <ion-label>Startups</ion-label>
        </ion-tab-button>
      </ion-tab-bar>
    </ion-tabs>
  </ion-page>
</template>
