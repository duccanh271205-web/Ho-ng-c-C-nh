export enum Screen {
  HOME = 'HOME',
  APPOINTMENTS = 'APPOINTMENTS',
  NOTIFICATIONS = 'NOTIFICATIONS',
  ACCOUNT = 'ACCOUNT',
  BOOKING = 'BOOKING',
  VOUCHER = 'VOUCHER',
  SUPPORT = 'SUPPORT',
  MEMBER_CARD = 'MEMBER_CARD',
  CHATBOT = 'CHATBOT',
  SERVICE_DETAILS = 'SERVICE_DETAILS',
}

export interface Appointment {
  id: string;
  serviceName: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  status: 'confirmed' | 'pending' | 'cancelled';
}