export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
  longDescription: string;
  features: string[];
}

export interface FleetVehicle {
  id: string;
  name: string;
  type: string;
  capacity: string;
  availability: 'Available' | 'In Transit' | 'Maintenance';
  description: string;
  imageUrl: string;
  specs: {
    payload: string;
    range: string;
    engine: string;
  };
}

export type ShipmentStatus = 'Pending' | 'In Transit' | 'Out for Delivery' | 'Delivered' | 'Exception';

export interface ShipmentTimelineItem {
  status: string;
  location: string;
  timestamp: string;
  description: string;
}

export interface ShipmentDetails {
  id: string;
  status: ShipmentStatus;
  location: string;
  driver: string;
  vehicle: string;
  estimatedDelivery: string;
  sender: string;
  receiver: string;
  pickupAddress: string;
  deliveryAddress: string;
  packageType: string;
  weight: string;
  timeline: ShipmentTimelineItem[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  feedback: string;
  rating: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface BookingFormData {
  senderName: string;
  receiverName: string;
  pickupAddress: string;
  deliveryAddress: string;
  packageType: string;
  weight: string;
  pickupDate: string;
  contactNumber: string;
  notes?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}
