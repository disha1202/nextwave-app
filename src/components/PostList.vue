<script setup lang="ts">
import {IonAvatar, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonImg} from "@ionic/vue";
import {getPostList} from "@/api/queries";
import {onMounted, ref} from "vue";
import {Post} from "@/types";
import {formatDate} from "@/utils";

const posts = ref<Post[]>([]);

const baseUrl = import.meta.env.VITE_DIRECTUS_BASE_URL

onMounted(async () => {
  posts.value = await getPostList() as unknown as Post[];
})


</script>
<template>
  <ion-card v-for="post in posts" :key="post.post_id">
    <ion-card-header>
      <ion-avatar>
        <img :alt="post.user_created.avatar.filename_disk || 'Avatar'"
             :src="`${baseUrl}/assets/${post.user_created.avatar.filename_disk}`"/>
      </ion-avatar>
      <div>
        <ion-card-title class="text-lg">{{ post.user_created.first_name }} {{ post.user_created.last_name }}</ion-card-title>
        <ion-card-subtitle>{{ formatDate(post.date_created) }}</ion-card-subtitle>
      </div>
    </ion-card-header>

    <ion-card-content>
      {{ post.description }}
      <ion-img v-if="post.media" class="ion-padding-top" :src="`${baseUrl}/assets/${post.media.filename_disk}`"
        :alt="post.title"></ion-img>
    </ion-card-content>
  </ion-card>
</template>

<style scoped>
ion-card-header {
  display: flex;
  flex-direction: row;
  gap: 15px;
  align-items: center;
}
</style>
