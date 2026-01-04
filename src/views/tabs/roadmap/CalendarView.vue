<script lang="ts" setup>
import { DateTime } from 'luxon';
import { IonButton, IonButtons, IonContent, IonIcon, IonPage, IonTitle, IonToolbar, IonRow, IonCol, IonHeader } from "@ionic/vue";
import { chevronBack, locationOutline, megaphoneOutline } from "ionicons/icons";
import { onMounted } from "vue";
import { getRoadmap, getRoadmapContent } from "@/api/queries";

let eventDetails = [] as any;

onMounted(async () => {
  const response = await getRoadmap() as any;
  if(response[0].roadmap_id) {
    const roadmapContent = await getRoadmapContent(response[0].roadmap_id);
    eventDetails = transformRoadmapData(roadmapContent);
  }

});

// function to generate random pastel color
function getRandomColor() {
  //list of soft pastels colors
  const colors = [
   '#EAE6F4',
   '#FFEFE7',
   '#E6F4F0',
   '#FED8E5',
    '#FEE9E1',
    '#FEECEC',
    '#FEE9E1',
    '#FEECEC',
  ];

  return colors[Math.floor(Math.random() * colors.length)];
}

function transformRoadmapData(data: any) {
  // Get the date of the first event to use as "Day 1"
  const firstEventDate = DateTime.fromISO(data[0]?.start_datetime).startOf('day');

  const eventDays = {} as any;

  data.forEach((item: any) => {
    const event = item.event_id ? item.event_id : item.stall_id;
    const start = DateTime.fromISO(item.start_datetime);
    const end = DateTime.fromISO(item.end_datetime);
    const duration = end.diff(start, 'minutes').minutes + 'min'; // Calculate duration in minutes
    const timeSlot = start.toFormat('hh:mm a'); // Time slot formatted as "HH:MM AM/PM"

    // Calculate the difference between the event date and the first event date
    const dayDifference = start.startOf('day').diff(firstEventDate, 'days').days + 1;
    const dayLabel = `Day ${dayDifference}`; // "Day 1", "Day 2", etc.

    // Prepare event object
    const eventObj = {
      title: event.name,
      subtitle: event.speaker ? event.speaker.user_entity_id.first_name + ' ' + event.speaker.user_entity_id.last_name : event.entity_role_id.organization_entity_id.title,
      content: event.speaker ? event.speaker.user_entity_id.title : event.entity_role_id.organization_entity_id.domain,
      location: event.location, // Placeholder, adjust as per available data
      duration,
    };

    // Initialize event day if it doesn't exist
    if (!eventDays[dayLabel]) {
      eventDays[dayLabel] = { label: dayLabel, timeSlots: {} };
    }

    // Initialize time slot if it doesn't exist
    if (!eventDays[dayLabel].timeSlots[timeSlot]) {
      eventDays[dayLabel].timeSlots[timeSlot] = [];
    }

    // Push event to the corresponding time slot
    eventDays[dayLabel].timeSlots[timeSlot].push(eventObj);
  });

  // Convert eventDays object into an array for the desired output format
  return Object.values(eventDays);
}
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
        <ion-title slot="start">Event Calendar</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content>
      <div class="p-4">
        <div v-for="day in eventDetails" :key="day.label">
          <div>
            <ion-row v-for="(events, time) in day.timeSlots" :key="time" class="flex gap-x-3 items-stretch">
              <!-- Left Content -->
              <ion-col class="text-lg font-bold" size="auto">
                <p>{{ day.label }}</p>
                <span class="text-xs text-gray-500">{{ time }}</span>
              </ion-col>
              <!-- End Left Content -->

              <!-- Icon and Vertical Line for Each Event -->
              <ion-col class="relative items-center justify-center mt-4 -mb-4 ion-no-padding" size="auto">
                <div class="w-2 h-2 rounded-full bg-gray-300"></div>

                <div class="absolute top-0 bottom-0 left-1/2 w-px bg-gray-300"></div>
              </ion-col>
              <!-- End Icon and Vertical Line -->

              <!-- Right Content -->
              <ion-col class="grow pt-0.5 pb-4 flex flex-col justify-center">
                <div :style="{ backgroundColor: getRandomColor() }" v-for="event in events" :key="event.title" class="flex gap-x-3 p-4 mb-4 event-card">
                  <span class="absolute right-4 text-sm text-gray-500 text-right">
                    {{ event.duration }}
                  </span>
                  <div class="icon-container h-10 p-3 w-12 ion-text-center">
                    <ion-icon class="w-5 h-5" :icon="megaphoneOutline"></ion-icon>
                  </div>
                  <div class="event-details">
                    <h3 class="font-bold text-blue-800">
                      {{ event.title }}
                    </h3>
                    <p class="mt-1 text-sm font-bold">
                      {{ event.subtitle }}
                    </p>
                    <p class="text-sm text-gray-600">
                      {{ event.content }}
                    </p>
                    <div class="flex text-sm items-center gap-2 mt-1 text-gray-800">
                      <ion-icon :icon="locationOutline"></ion-icon>
                      <p>{{ event.location }}</p>
                    </div>
                  </div>
                </div>
              </ion-col>
            </ion-row>
          </div>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>
<style>
.event-card {
  border-radius: 0.5rem;
  background-color: #effaf6;
}

.icon-container {
  background-color: #fff;
  border-radius: 0.5rem;
  max-height: fit-content;
}
</style>
