<script lang="ts" setup>
import { onMounted, ref } from "vue";
import {
  IonContent,
  IonItem,
  IonLabel,
  IonList,
  IonMenu,
  IonCol,
  IonRow,
  IonGrid,
  IonMenuToggle,
} from "@ionic/vue";
import { getUserProfile } from "@/api/auth";

const userProfile = ref<any>();
const baseUrl = import.meta.env.VITE_DIRECTUS_BASE_URL;

// fetch user profile on mounted
onMounted(async () => {
  const result = await getUserProfile();
  if (result !== false) {
    userProfile.value = result;
  }
});
</script>

<template>
  <!--Side Menu-->
  <ion-menu content-id="main-content" side="start">
    <ion-content>
      <ion-grid class="ion-padding bg-gray-50">
        <ion-row>
          <ion-col size="4">
            <img
              :src="`${baseUrl}/assets/${userProfile?.avatar.filename_disk}`"
              alt="Profile Picture"
              class="rounded-full"
            />
          </ion-col>
        </ion-row>
        <ion-row>
          <ion-col>
            <ion-label>
              <h2 class="text-2xl">
                {{ userProfile?.first_name }} {{ userProfile?.last_name }}
              </h2>
              <p>{{ userProfile?.title }}</p>
            </ion-label>
          </ion-col>
        </ion-row>
      </ion-grid>
      <ion-list>
        <ion-item class="item-header" lines="none">
          <p class="text-xl font-bold text-gray-800 mt-4 mb-2">Profile</p>
        </ion-item>
        <ion-menu-toggle>
          <ion-item
            :router-link="{
              name: 'profile',
              params: { id: userProfile?.entity_role_id[0] },
            }"
            button
          >
            <ion-label>My Profile</ion-label>
          </ion-item>
        </ion-menu-toggle>

        <ion-item
          button
          :router-link="{
            name: 'profile',
            params: { id: userProfile?.organization?.entity_role[0] },
          }"
        >
          <ion-label>Startup Profile</ion-label>
        </ion-item>

        <ion-item class="item-header mt-4" lines="none">
          <p class="text-xl font-bold text-gray-800 mt-4 mb-2">Network</p>
        </ion-item>
        <ion-item button>
          <ion-label>Saved Startups</ion-label>
        </ion-item>
        <ion-item button>
          <ion-label>Saved People</ion-label>
        </ion-item>
        <ion-item button>
          <ion-label>Invitations to Connect</ion-label>
        </ion-item>
        <ion-item button>
          <ion-label>Interested People</ion-label>
        </ion-item>

        <ion-item class="item-header mt-4" lines="none">
          <p class="text-xl font-bold text-gray-800 mt-4 mb-2">Setting</p>
        </ion-item>
        <ion-item button>
          <ion-label>Privacy Control</ion-label>
        </ion-item>
        <ion-item button>
          <ion-label>Help & Support</ion-label>
        </ion-item>
      </ion-list>
    </ion-content>
  </ion-menu>
</template>

<style scoped></style>
