import { toastController } from "@ionic/vue";
import { DateTime } from 'luxon';

export const showToast = async (position: 'top' | 'bottom' | 'middle', message: string) => {
    const toast = await toastController.create({
      message: message,
      duration: 1500,
      position: position,
      color: 'dark'
    });

    await toast.present();
  }


  export const formatDate = (date: string) => {
    return DateTime.fromISO(date).toFormat('hh:mm a, dd LLL');
  }  