<script lang="ts" setup>
import {
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonMenuButton,
  IonPage,
  IonTitle,
  IonToolbar,
} from "@ionic/vue";
import { notificationsOutline, search } from "ionicons/icons";
import PostList from "@/components/PostList.vue";
import VotingCard from "@/components/VotingCard.vue";
</script>

<template>
  <ion-page>
    <ion-header>
      <ion-toolbar class="p-1">
        <ion-buttons slot="start">
          <ion-menu-button />
        </ion-buttons>
        <ion-title>Nextwave Goa</ion-title>
        <ion-buttons slot="end">
          <ion-button :router-link="{ name: 'search' }">
            <ion-icon slot="icon-only" :icon="search"></ion-icon>
          </ion-button>
          <ion-button :router-link="{ name: 'notification' }">
            <ion-icon slot="icon-only" :icon="notificationsOutline"></ion-icon>
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>
    <ion-content>
      <VotingCard />
      <PostList />
    </ion-content>
  </ion-page>
</template>
