<script lang="ts" setup>
import { onMounted, ref } from "vue";
import EntityListItem from "@/components/EntityListItem.vue";
import {
  IonButton,
  IonButtons,
  IonIcon,
  IonPage,
  IonTitle,
  IonToolbar,
  IonHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonImg,
  IonContent,
} from "@ionic/vue";
import {
  chevronBack,
  logoFacebook,
  logoInstagram,
  logoLinkedin,
  logoWhatsapp,
  mailOutline,
} from "ionicons/icons";
import { useRoute } from "vue-router";
import { getEntityById } from "@/api/queries";

const entity = ref<any>();

const route = useRoute();

const entityListItemProps = ref<any>();
const baseUrl = import.meta.env.VITE_DIRECTUS_BASE_URL;

onMounted(async () => {
  const response = await getEntityById(route.params.id as string);
  if (response) {
    if (response.entity_type === "user") {
      entity.value = response.user_entity_id;
      entity.value.type = response.entity_type;
      entity.value.visibility = response.visibility;
      if (entity.value.organization)
        entityListItemProps.value = [{
          id: entity?.value?.organization?.entity_role[0].id,
          avatar: `${baseUrl}/assets/${entity.value.organization.logo.filename_disk}`,
          title: entity.value.organization.title,
          heading: entity.value.organization.domain,
          description: `${entity.value.organization.city}, ${entity.value.organization.state}`,
        }];
    } else {
      entity.value = response.organization_entity_id;
      entity.value.type = response.entity_type;
      entity.value.avatar = entity.value.logo;
      entity.value.visibility = response.visibility;
      if (entity.value.members)
        entityListItemProps.value = entity.value.members.map((member: any) => ({
          id: member.entity_role_id[0].id,
          avatar: `${baseUrl}/assets/${member?.avatar?.filename_disk}`,
          title: `${member?.first_name} ${member?.last_name}`,
          heading: member?.title,
          description: member?.email,
        }));
    }
  }
});
</script>

<template>
  <ion-page>
    <ion-header>
      <ion-toolbar class="p-1">
        <ion-buttons slot="start">
          <ion-button :router-link="{ name: 'roadmap' }" router-direction="back">
            <ion-icon slot="icon-only" :icon="chevronBack"></ion-icon>
          </ion-button>
        </ion-buttons>
        <ion-title slot="start">Profile</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content>
      <div>
        <ion-img class="h-48 object-cover"
          src="https://images.unsplash.com/photo-1554629947-334ff61d85dc?ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&ixlib=rb-1.2.1&auto=format&fit=crop&w=1024&h=1280&q=80"></ion-img>
      </div>
      <div class="text-center">
        <div class="text-center">
          <div class="flex justify-center">
            <img class="h-32 w-32 bottom-14 relative" :src="`${baseUrl}/assets/${entity?.avatar?.filename_disk}`"
              alt="Profile Picture" />
          </div>
          <div class="details">
            <ion-card-title class="text-lg">{{ entity?.first_name }} {{ entity?.last_name }}
            </ion-card-title>
            <ion-card-subtitle>{{ entity?.title }}</ion-card-subtitle>
          </div>
        </div>
      </div>

      <div v-if="entityListItemProps">
        <h3 class="font-semibold text-large py-3 px-5">{{ entity?.type === 'user' ? 'Organization' : 'Members' }}</h3>
        <EntityListItem v-for="item in entityListItemProps" :key="item.description" :item="item"></EntityListItem>
      </div>

      <div v-if="entity?.visibility" class="p-4">
        <h3 class="font-semibold">Socials</h3>
        <div class="my-4 flex justify-around">
          <a v-if="entity?.facebook" :href="entity?.facebook" target="_blank" rel="noopener noreferrer">
            <ion-button class="rounded" type="icon">
              <ion-icon :icon="logoFacebook"></ion-icon>
            </ion-button>
          </a>
          <a v-if="entity?.instagram" :href="entity?.instagram" target="_blank" rel="noopener noreferrer">
            <ion-button class="rounded" type="icon">
              <ion-icon :icon="logoInstagram"></ion-icon>
            </ion-button>
          </a>
          <a v-if="entity?.phone" :href="`https://wa.me/${entity?.phone}`" target="_blank" rel="noopener noreferrer">
            <ion-button class="rounded" type="icon">
              <ion-icon :icon="logoWhatsapp"></ion-icon>
            </ion-button>
          </a>
          <a v-if="entity?.linkedIn" :href="entity?.linkedIn" target="_blank" rel="noopener noreferrer">
            <ion-button class="rounded" type="icon">
              <ion-icon :icon="logoLinkedin"></ion-icon>
            </ion-button>
          </a>
          <a v-if="entity?.email" :href="`mailto:${entity?.email}`" target="_blank" rel="noopener noreferrer">
            <ion-button class="rounded" type="icon">
              <ion-icon :icon="mailOutline"></ion-icon>
            </ion-button>
          </a>
        </div>
      </div>
      <div class="p-4">
        <h3 class="font-semibold mb-4">Description</h3>
        <p class="text-gray-500">
          {{ entity?.description }}
        </p>
      </div>
    </ion-content>
  </ion-page>
</template>

<style scoped>
.details {
  margin-top: -3rem;
}
</style>
