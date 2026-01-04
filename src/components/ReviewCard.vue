<script lang="ts" setup>

import { IonCard, IonCardHeader, IonCardContent, IonCardTitle, IonCardSubtitle, IonAvatar, IonIcon } from "@ionic/vue";
import { starOutline } from "ionicons/icons";
</script>

<template>
    <ion-card>
        <ion-card-header class="flex flex-row justify-between row">
            <div class="flex flex-row gap-x-4">
                <ion-avatar>
                <img alt="Silhouette of a person's head" src="https://ionicframework.com/docs/img/demos/avatar.svg" />
            </ion-avatar>
            <div>
                <ion-card-title class="text-lg">Sarah Thompson</ion-card-title>
                <ion-card-subtitle>2 hours ago</ion-card-subtitle>
            </div>
            </div>
            
            <div>
                <ion-icon size="medium" :icon="starOutline"></ion-icon>
                <ion-icon size="medium" :icon="starOutline"></ion-icon>
                <ion-icon size="medium" :icon="starOutline"></ion-icon>
                <ion-icon size="medium" :icon="starOutline"></ion-icon>
                <ion-icon size="medium" :icon="starOutline"></ion-icon>
            </div>
        </ion-card-header>

        <ion-card-content>
            The image brilliantly encapsulates the fusion of technology and human collaboration. The futuristic elements
            really bring out the potential of quantum computing to revolutionize industries.
            Truly inspiring work!
        </ion-card-content>
    </ion-card>
</template>

<style scoped></style>
