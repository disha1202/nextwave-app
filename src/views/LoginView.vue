<script lang="ts" setup>
import { IonButton, IonInput, IonHeader, IonPage, IonContent, IonToolbar, IonTitle } from "@ionic/vue";
import { ref } from "vue";
import { login } from '@/api/auth'

const email = ref("");
const password = ref("");
</script>

<template>
    <ion-page>
        <ion-header>
            <ion-toolbar>
                <ion-title>Login</ion-title>
            </ion-toolbar>
        </ion-header>
        <ion-content>
            <div>
                <ion-input v-model="email" type="email" placeholder="Email" />
                <ion-input v-model="password" type="password" placeholder="Password" />
                <ion-button @click="login(email, password)">Login</ion-button>
            </div>
        </ion-content>
    </ion-page>
</template>



<style scoped>
/* Add your custom styles here */
</style>
