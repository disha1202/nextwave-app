<script lang="ts" setup>
import {
  IonButton,
  IonButtons,
  IonContent,
  IonIcon,
  IonPage,
  IonTitle,
  IonToolbar,
  IonMenuButton,
  IonHeader,
} from "@ionic/vue";
import { calendarOutline } from "ionicons/icons";
import PostList from "@/components/PostList.vue";
</script>

<template>
  <ion-page>
    <ion-header>
      <ion-toolbar class="p-1">
        <ion-buttons slot="start">
          <ion-menu-button />
        </ion-buttons>
        <ion-title slot="start">Roadmap</ion-title>
        <ion-buttons slot="end">
          <ion-button :router-link="{ name: 'roadmap-calendar' }" router-direction="forward">
            <ion-icon slot="icon-only" :icon="calendarOutline"></ion-icon>
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>
    <ion-content>
      <PostList />
    </ion-content>
  </ion-page>
</template>
