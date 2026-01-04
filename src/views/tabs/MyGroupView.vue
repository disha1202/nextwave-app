<script lang="ts" setup>
import {
  IonButton,
  IonButtons,
  IonContent,
  IonIcon,
  IonModal,
  IonPage,
  IonSegment,
  IonSegmentButton,
  IonTitle,
  IonToolbar,
  IonMenuButton,
  IonHeader,
  IonImg,
  IonAvatar,
  IonLabel,
  IonItem,
  IonList,
  IonSpinner,
} from "@ionic/vue";
import { bookmarkOutline, filter, search } from "ionicons/icons";
import { onMounted, reactive, ref } from "vue";
import EntityListItem from "@/components/EntityListItem.vue";
import { getAllGroupMembers, getAllGroupStartups, getGroupInvesters } from "@/api/queries";

const entityFilter = ref("allMembers");
const baseUrl = import.meta.env.VITE_DIRECTUS_BASE_URL;

let groupMembers = reactive<any>([]);
let groupStartups = reactive<any>([]);
let groupInvestors = reactive<any>([]);
const isLoading = ref(true); // New loading state

const segmentChanged = async (event: CustomEvent) => {
  isLoading.value = true; // Set loading state when segment changes
  entityFilter.value = event.detail.value;

  if (event.detail.value === "allMembers") {
    groupMembers = await getAllGroupMembers();
    groupMembers = groupMembers.map((member: any) => {
      const userDetails = member.entity_role_id.user_entity_id;
      return {
        id: member.entity_role_id.id,
        avatar: `${baseUrl}/assets/${userDetails.avatar?.filename_disk}`,
        title: userDetails.first_name + " " + userDetails.last_name,
        heading: userDetails.title,
      };
    });
  } else if (event.detail.value === "startups") {
    groupStartups = await getAllGroupStartups();
    groupStartups = groupStartups.map((startup: any) => {
      startup = startup.entity_role_id.organization_entity_id;
      return {
        id: startup.entity_role[0].id,
        avatar: `${baseUrl}/assets/${startup.logo.filename_disk}`,
        title: startup.title,
        heading: startup.domain,
        description: `${startup.city}, ${startup.state}`,
      };
    });
  } else if (event.detail.value === "investors") {
    groupInvestors = await getGroupInvesters();
    groupInvestors = groupInvestors.map((member: any) => {
      member = member.entity_role_id.user_entity_id;
      return {
        id: member.entity_role_id[0].id,
        avatar: `${baseUrl}/assets/${member.avatar?.filename_disk}`,
        title: member.first_name + " " + member.last_name,
        heading: member.title,
      };
    });
  }

  isLoading.value = false; // Data is loaded, turn off the loading state
};

onMounted(async () => {
  isLoading.value = true; // Set loading state before fetching data

  groupMembers = await getAllGroupMembers();
  groupMembers = groupMembers.reduce((members: any, member: any) => {
    member = member.entity_role_id.user_entity_id;
    members.push({
      id: member.entity_role_id[0].id,
      avatar: `${baseUrl}/assets/${member.avatar?.filename_disk}`,
      title: member.first_name + " " + member.last_name,
      heading: member.title,
    });
    return members;
  }, []);

  isLoading.value = false; // Turn off loading after data is fetched
});
</script>


<template>
  <ion-page ref="page">
    <ion-header>
      <ion-toolbar class="p-1">
        <ion-buttons slot="start">
          <ion-menu-button />
        </ion-buttons>
        <ion-title slot="start">My Group</ion-title>
        <ion-buttons slot="end">
          <ion-button :router-link="{ name: 'search' }">
            <ion-icon slot="icon-only" :icon="search"></ion-icon>
          </ion-button>
          <ion-button :router-link="{ name: 'bookmark' }">
            <ion-icon slot="icon-only" :icon="bookmarkOutline"></ion-icon>
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
      <ion-toolbar class="p-1">
        <ion-segment slot="start" v-model="entityFilter" @ionChange="segmentChanged">
          <ion-segment-button value="allMembers">
            All members
          </ion-segment-button>

          <ion-segment-button value="startups">
            Startups
          </ion-segment-button>

          <ion-segment-button value="investors">
            Investors
          </ion-segment-button>
        </ion-segment>
        <ion-button id="open-modal" slot="end" fill="clear">
          <ion-icon slot="icon-only" :icon="filter"></ion-icon>
        </ion-button>
      </ion-toolbar>
    </ion-header>
    <ion-content>
      <!-- Show loading message or spinner -->
      <div class="center ion-text-center" v-if="isLoading">
        <ion-spinner name="circular"></ion-spinner>
      </div>

      <!-- Show members -->
      <div v-if="groupMembers.length && entityFilter == 'allMembers' && !isLoading">
        <EntityListItem v-for="member in groupMembers" :key="member.id" :item="member" />
      </div>

      <!-- Show startups -->
      <div v-else-if="groupStartups.length && entityFilter == 'startups' && !isLoading">
        <EntityListItem v-for="startup in groupStartups" :key="startup.id" :item="startup" />
      </div>

      <!-- Show investors -->
      <div v-else-if="groupInvestors.length && entityFilter == 'investors' && !isLoading">
        <EntityListItem v-for="investor in groupInvestors" :key="investor.id" :item="investor" />
      </div>

      <!-- No data case -->
      <div class="center ion-text-center" v-else-if="!isLoading">No data available</div>

      <ion-modal ref="modal" :breakpoints="[0, 0.5, 0.75]" :initial-breakpoint="0.5" trigger="open-modal">
        <ion-content class="ion-padding">
          <ion-list>
            <ion-item>
              <ion-avatar slot="start">
                <ion-img src="https://i.pravatar.cc/300?u=b"></ion-img>
              </ion-avatar>
              <ion-label>
                <h2>Connor Smith</h2>
                <p>Sales Rep</p>
              </ion-label>
            </ion-item>
            <ion-item>
              <ion-avatar slot="start">
                <ion-img src="https://i.pravatar.cc/300?u=a"></ion-img>
              </ion-avatar>
              <ion-label>
                <h2>Daniel Smith</h2>
                <p>Product Designer</p>
              </ion-label>
            </ion-item>
            <ion-item>
              <ion-avatar slot="start">
                <ion-img src="https://i.pravatar.cc/300?u=d"></ion-img>
              </ion-avatar>
              <ion-label>
                <h2>Greg Smith</h2>
                <p>Director of Operations</p>
              </ion-label>
            </ion-item>
            <ion-item>
              <ion-avatar slot="start">
                <ion-img src="https://i.pravatar.cc/300?u=e"></ion-img>
              </ion-avatar>
              <ion-label>
                <h2>Zoey Smith</h2>
                <p>CEO</p>
              </ion-label>
            </ion-item>
          </ion-list>
        </ion-content>
      </ion-modal>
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
