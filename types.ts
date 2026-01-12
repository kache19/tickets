
export enum UserRole {
  ADMIN = 'ADMIN',
  ORGANIZER = 'ORGANIZER',
  ATTENDEE = 'ATTENDEE'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  location: string;
  date: string;
  category: string;
  imageUrl: string;
  organizerId: string;
  currency: string;
  ticketTypes: TicketType[];
  isApproved: boolean;
}

export interface TicketType {
  id: string;
  name: string;
  price: number;
  capacity: number;
  sold: number;
  type: 'free' | 'paid' | 'vip' | 'early-bird';
}

export interface ValidationLog {
  timestamp: string;
  status: 'success' | 'failed' | 'duplicate';
  deviceId: string;
  ticketId: string;
}

export interface Ticket {
  id: string;
  eventId: string;
  userId: string;
  ticketTypeId: string;
  qrCode: string;
  ticketHash: string; // Unique cryptographic identifier
  status: 'active' | 'scanned' | 'cancelled';
  purchaseDate: string;
  lastScannedAt?: string;
}
