export interface ChecklistItem {
  id: string;
  text: string;
  category: string;
  required: boolean;
}

export interface ChecklistSubmission {
  id: string;
  driverName: string;
  licensePlate: string;
  items: ChecklistItem[];
  completedItems: string[];
  timestamp: Date;
  location?: {
    latitude: number;
    longitude: number;
  };
  isOffline: boolean;
}

export interface AccidentReport {
  id: string;
  driverName: string;
  licensePlate: string;
  timestamp: Date;
  location?: {
    latitude: number;
    longitude: number;
  };
  // Accident form fields
  dateOfAccident: string;
  timeOfAccident: string;
  locationOfAccident: string;
  description: string;
  weatherConditions: string;
  roadConditions: string;
  otherVehiclesInvolved: string;
  injuries: string;
  policeReport: string;
  insuranceCompany: string;
  claimNumber: string;
  photos: string[]; // URLs to uploaded photos
  isOffline: boolean;
}

export interface AdminUser {
  uid: string;
  email: string;
  role: 'admin' | 'manager';
} 