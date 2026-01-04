<script lang="ts" setup>
import {
  IonCard,
  IonNote,
  IonButton,
  IonCardHeader,
  IonCardTitle,
} from "@ionic/vue";
</script>

<template>
  <ion-card class="p-3">
    <ion-note class="text-left text-white px-3 my-3">
      Clash of Startups
    </ion-note>
    <ion-card-header>
      <ion-card-title class="text-center text-white"
        >Voting Started</ion-card-title
      >
    </ion-card-header>
    <ion-button class="text-lg" expand="block" shape="round"
      >Vote Now</ion-button
    >
  </ion-card>
</template>

<style scoped>
ion-card {
  --background: #422109;
  --color: #ffffff;
  border: 4px solid #e68846;
}

ion-button {
  --background: linear-gradient(93.74deg, #ad5c22 0%, #874212 100%);
  --background-hover: linear-gradient(93.74deg, #ad5c22 0%, #874212 100%);
  --background-activated: linear-gradient(93.74deg, #ad5c22 0%, #874212 100%);
  --background-focused: linear-gradient(93.74deg, #ad5c22 0%, #874212 100%);

  --color: #fff;
  --border-color: #c36b2d;
  --border-width: 2px;
  --box-shadow: 0px 0px 15px 0px #ff86004d;

  --padding-top: 6px;
  --padding-bottom: 6px;
}
</style>
