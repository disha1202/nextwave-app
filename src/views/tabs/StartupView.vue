<script lang="ts" setup>
import {
  IonButton,
  IonButtons,
  IonContent,
  IonIcon,
  IonPage,
  IonSegment,
  IonSegmentButton,
  IonTitle,
  IonToolbar,
  IonSpinner,
  IonMenuButton,
  IonHeader
} from "@ionic/vue";
import {bookmarkOutline, search} from 'ionicons/icons';
import {onMounted, reactive, ref} from "vue";
import EntityListItem from '@/components/EntityListItem.vue';
import {getListOfStartups} from '@/api/queries';

const entityFilter = ref('suggested');
const baseUrl = import.meta.env.VITE_DIRECTUS_BASE_URL;
let startups = reactive<any[]>([]);
const isLoading = ref(false);
onMounted(async () => {
  isLoading.value = true;
  startups = await getListOfStartups() as any;
  startups = startups.map((startup: any) => {
      startup = startup.organization_entity_id;
      return {
        id: startup.entity_role[0]?.id,
        avatar: `${baseUrl}/assets/${startup.logo.filename_disk}`,
        title: startup.title,
        heading: startup.domain,
        description: `${startup.city}, ${startup.state}`,
      };
    });
  isLoading.value = false;
});

const handleSegmentChange = async (event: any) => {
  entityFilter.value = event.detail.value;

  isLoading.value = true;
  startups = await getListOfStartups() as any;
  startups = startups.map((startup: any) => {
      startup = startup.organization_entity_id;
      return {
        id: startup.entity_role[0]?.id,
        avatar: `${baseUrl}/assets/${startup.logo.filename_disk}`,
        title: startup.title,
        heading: startup.domain,
        description: `${startup.city}, ${startup.state}`,
      };
    });
  isLoading.value = false;
};

</script>

<template>
  <ion-page>
    <ion-header>
      <ion-toolbar class="p-1">
      <ion-buttons slot="start">
        <ion-menu-button/>
      </ion-buttons>
      <ion-title slot="start">Network</ion-title>
      <ion-buttons slot="end">
        <ion-button :router-link="{ name: 'search'}">
          <ion-icon slot="icon-only" :icon="search"></ion-icon>
        </ion-button>
        <ion-button :router-link="{ name: 'bookmark' }">
          <ion-icon slot="icon-only" :icon="bookmarkOutline"></ion-icon>
        </ion-button>
      </ion-buttons>
    </ion-toolbar>
      <ion-toolbar>
        <ion-segment @ionChange="handleSegmentChange" v-model="entityFilter">
          <ion-segment-button value="suggested">
            Suggested
          </ion-segment-button>

          <ion-segment-button value="startups">
            All Startups
          </ion-segment-button>
        </ion-segment>
      </ion-toolbar>
    </ion-header>
    <ion-content>
      <div class="center ion-text-center" v-if="isLoading">
        <ion-spinner name="circular"></ion-spinner>
      </div>

      <div v-else-if="entityFilter === 'suggested'">
        <EntityListItem v-for="startup in startups" :key="startup.id" :item="startup" />
      </div>

      <div v-else-if="entityFilter === 'startups'">
        <EntityListItem v-for="startup in startups" :key="startup.id" :item="startup" />
      </div>

    </ion-content>
  </ion-page>
</template>
<style>
.center {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
</style>
