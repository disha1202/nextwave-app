<script lang="ts" setup>
import { IonProgressBar, IonIcon } from "@ionic/vue";
import { starOutline, starHalf, star } from "ionicons/icons";

const starRating = 4.1;
const totalRatings = 120;
const ratingDistribution: Record<number, number> = {
    5: 89,
    4: 12,
    3: 15,
    2: 0,
    1: 4,
};
</script>

<template>
    <div class="text-center">
        <div class="text-center pt-8 pb-2">
            <!-- Star Ratings -->
            <div class="flex items-center justify-center gap-x-2">
                <ion-icon :icon="starRating >= 1 ? star : starRating >= 0.5 ? starHalf : starOutline
                    " size="large"></ion-icon>
                <ion-icon :icon="starRating >= 2 ? star : starRating >= 1.5 ? starHalf : starOutline
                    " size="large"></ion-icon>
                <ion-icon :icon="starRating >= 3 ? star : starRating >= 2.5 ? starHalf : starOutline
                    " size="large"></ion-icon>
                <ion-icon :icon="starRating >= 4 ? star : starRating >= 3.5 ? starHalf : starOutline
                    " size="large"></ion-icon>
                <ion-icon :icon="starRating >= 5 ? star : starRating >= 4.5 ? starHalf : starOutline
                    " size="large"></ion-icon>
            </div>
        </div>
        <p>{{ totalRatings }} ratings</p>

        <div class="m-auto max-w-fit my-6">
            <div v-for="(rating) in Object.keys(ratingDistribution).reverse()" :key="rating" class="flex items-center gap-x-3">
                <span>{{rating}} star</span><ion-progress-bar color="medium" class="w-40"
                    :value="(ratingDistribution[Number(rating)]/100)"></ion-progress-bar><span>{{ ratingDistribution[Number(rating)]
                    }}</span>
            </div>
        </div>
    </div>
</template>
