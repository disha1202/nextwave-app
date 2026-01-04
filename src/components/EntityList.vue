<script lang="ts" setup>
// FIXME: This component is deprecated. Please use EntityListItem directly instead.
import {IonList, IonButton} from "@ionic/vue";
import {defineProps} from "vue";
import EntityListItem from "@/components/EntityListItem.vue";
import {EntityListItemType} from "@/types";

// Use defineProps to declare the items prop
const props = defineProps<{
  items: EntityListItemType[];
}>();

</script>

<template>
  <ion-list>
    <EntityListItem v-for="(item, index) in props.items" :key="item.id || index" :item="item">
      <template #action>
        <ion-button color="primary">Action</ion-button>
      </template>
    </EntityListItem>
  </ion-list>
</template>

<style scoped>
ion-card-header {
  display: flex;
  flex-direction: row;
  gap: 15px;
  align-items: center;
}
</style>
