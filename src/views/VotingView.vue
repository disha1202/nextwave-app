<script lang="ts" setup>
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardSubtitle,
  IonCardTitle,
  IonContent,
  IonImg,
  IonPage,
  IonProgressBar,
} from "@ionic/vue";
</script>

<template>
  <ion-page>
    <ion-content>
      <div
        class="border-radius-example text-center flex justify-center items-center"
        id="border-radius-bottom"
      >
        <p class="text-white text-3xl font-semibold h-fit">Clash of Startups</p>
      </div>

      <ion-progress-bar class="h-8 mx-auto my-8" value="0.6"></ion-progress-bar>

      <h3 class="text-white text-center text-2xl">Select Startup To Vote</h3>

      <ion-card v-for="i in 4" :key="i" class="rounded-3xl">
        <ion-card-content class="flex gap-x-4">
          <ion-img class="rounded-3xl" src="https://via.placeholder.com/70" />
          <div>
            <ion-card-title class="text-white">Startup {{ i }}</ion-card-title>
            <ion-card-subtitle class="text-gray-400"
              >Fintech (Micro-lending)</ion-card-subtitle
            >
          </div>
        </ion-card-content>
      </ion-card>

      <ion-button expand="block"> Lock My Votes </ion-button>
    </ion-content>
  </ion-page>
</template>

<style scoped>
ion-content {
  --background: #422109;
}

ion-progress-bar {
  --background: #422109;
  --progress-background: linear-gradient(93.74deg, #ad5c22 0%, #874212 100%);
  border: 2px solid #c36b2d;
  width: 90%;
}

.border-radius-example {
  height: 100px;
  background: linear-gradient(180deg, #422109 24.5%, #b66226 138.19%);
  padding: 5px;
  border-bottom: 6px solid #c36b2d;
  box-shadow: 0px 0px 15px 0px #ff86004d;
}

ion-card {
  --background: linear-gradient(93.74deg, #80461d 0%, #663716 100%);
  --color: #ffffff;
  border: 4px solid #e68846;
}

#border-radius-bottom {
  -moz-border-radius-bottomleft: 100%35px;
  -webkit-border-bottom-left-radius: 100%35px;
  border-bottom-left-radius: 100%35px;
  -moz-border-radius-bottomright: 100%35px;
  -webkit-border-bottom-right-radius: 100%35px;
  border-bottom-right-radius: 100%35px;
}

ion-button {
  --background: linear-gradient(93.74deg, #ad5c22 0%, #874212 100%);
  --background-hover: linear-gradient(93.74deg, #ad5c22 0%, #874212 100%);
  --background-activated: linear-gradient(93.74deg, #ad5c22 0%, #874212 100%);
  --background-focused: linear-gradient(93.74deg, #ad5c22 0%, #874212 100%);
  --color: #fff;
  border: 2px solid #c36b2d;
  border-radius: 15px;
  width: 90%;
  margin: auto;

  --padding-top: 6px;
  --padding-bottom: 6px;
}
</style>
