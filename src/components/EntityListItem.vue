<script lang="ts" setup>
import { IonAvatar, IonImg, IonItem, IonLabel } from "@ionic/vue";
import { defineProps } from "vue";
import { EntityListItemType } from "@/types";

// Use defineProps to declare the items prop
const props = defineProps<{
  item: EntityListItemType;
}>();
</script>

<template>
  <ion-item
    button
    :router-link="{
      name: 'profile',
      params: { id: props.item?.id },
    }"
    lines="full"
  >
    <ion-avatar slot="start">
      <ion-img :src="props.item?.avatar"></ion-img>
    </ion-avatar>
    <ion-label>
      <h2>{{ props.item?.title }}</h2>
      <p>{{ props.item?.heading }}</p>
      <p>{{ props.item?.description }}</p>
    </ion-label>
    <div slot="end">
      <slot name="action"></slot>
    </div>
  </ion-item>
</template>

<style scoped>
ion-card-header {
  display: flex;
  flex-direction: row;
  gap: 15px;
  align-items: center;
}
</style>
