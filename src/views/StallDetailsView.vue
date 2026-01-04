<script lang="ts" setup>
import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonContent,
  IonLabel,
  IonPage,
  IonTitle,
  IonToolbar,
  IonSegment,
  IonSegmentButton,
  IonHeader,
  IonModal,
  IonIcon,
  IonInput,
} from "@ionic/vue";
import {
  checkmarkCircle,
  chevronBack,
  starOutline,
} from "ionicons/icons";
import StallDetails from "@/components/StallDetails.vue";
import RatingSummary from "@/components/RatingSummary.vue";
import ReviewCard from "@/components/ReviewCard.vue";
import { ref } from "vue";

const selectedSegment = ref("description");
const isReviewAdded = ref(false);
</script>

<template>
  <ion-page>
    <ion-header>
      <ion-toolbar class="p-1">
        <ion-buttons slot="start">
          <ion-back-button :icon="chevronBack" default-href="#" text=""></ion-back-button>
        </ion-buttons>
        <ion-title>Startup Stall</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content>
      <div class="flex flex-col items-center stall-details">
        <div class="flex p-8 gap-x-4 items-center pb-0">
          <img class="rounded-xl" src="https://via.placeholder.com/90" alt="" />
          <IonLabel>
            <h2>QuantumArc Technologies</h2>
            <p>Advanced Computing & Quantum Software</p>
          </IonLabel>
        </div>

        <ion-button id="open-modal" size="small" shape="round" color="dark" class="w-44 h-9 m-6">Rate Us</ion-button>
      </div>

      <ion-segment mode="md" v-model="selectedSegment">
        <ion-segment-button value="description">
          <ion-label>Description</ion-label>
        </ion-segment-button>
        <ion-segment-button value="rating">
          <ion-label>Review & Rating</ion-label>
        </ion-segment-button>
      </ion-segment>

      <div v-if="selectedSegment === 'description'">
        <StallDetails />
      </div>

      <div v-else>
        <RatingSummary />
        <ReviewCard v-for="i in 3" :key="i" />
      </div>
      <ion-modal trigger="open-modal" :initial-breakpoint="0.5">
        <ion-content class="ion-padding">
          <div v-if="!isReviewAdded" class="h-2/6">
            <div class="h-5/6 justify-center flex align-center flex-col text-center">
              <p class="font-bold text-lg">Rate our Idea</p>
              <div class="text-center pt-4 pb-2">
                <ion-icon size="large" :icon="starOutline"></ion-icon>
                <ion-icon size="large" :icon="starOutline"></ion-icon>
                <ion-icon size="large" :icon="starOutline"></ion-icon>
                <ion-icon size="large" :icon="starOutline"></ion-icon>
                <ion-icon size="large" :icon="starOutline"></ion-icon>
              </div>
            </div>
            <div>
              <ion-input class="mb-4" color="medium" fill="outline" placeholder="Add a comment"></ion-input>
              <ion-button @click="isReviewAdded = true" class="h-12" color="dark" expand="block"
                shape="round">Submit</ion-button>
            </div>
          </div>
          <div v-else class="text-center flex flex-col justify-between h-2/5">
            <div>
              <ion-icon class="h-32 w-32" :icon="checkmarkCircle"></ion-icon>
              <p class="font-semibold text-2xl">Thank you!!</p>
              <p class="text-gray-500">Your review is saved.</p>
            </div>
            <ion-button class="h-12" color="dark" expand="block" shape="round">Done</ion-button>
          </div>
        </ion-content>
      </ion-modal>
    </ion-content>
  </ion-page>
</template>

<style scoped>
.stall-details {
  background-color: #f6ede3;
}
</style>
