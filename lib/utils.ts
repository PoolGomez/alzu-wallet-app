// lib/utils.js
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { Timestamp } from 'firebase/firestore';

export function formatDate(dateString: Timestamp) {
  // format date nicely
  // example: from this 👉 2025-05-20 to this 👉 May 20, 2025
  
  return format(dateString.toDate(), "dd MMM. yyyy - h:mm a", { locale: es } )
  // return date.toLocaleDateString("en-US", {
  //   year: "numeric",
  //   month: "long",
  //   day: "numeric",
  // });
}