// User Types
export type UserRole = 'shipper' | 'carrier' | 'admin';

export interface User {
  id: string;
  email: string;
  role: UserRole;
  firstName: string;
  lastName: string;
  phone?: string;
  companyName?: string;
  abn?: string; // Australian Business Number
  avatarUrl?: string;
  isVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface ShipperProfile extends User {
  role: 'shipper';
  businessType?: string;
  averageLoadsPerMonth?: number;
}

export interface CarrierProfile extends User {
  role: 'carrier';
  mcNumber?: string; // Motor Carrier Number
  fleetSize?: number;
  equipmentTypes: EquipmentType[];
  serviceAreas: string[];
  insuranceExpiry?: Date;
  rating?: number;
  totalLoadsCompleted?: number;
}

// Equipment Types
export type EquipmentType =
  | 'flatbed'
  | 'van'
  | 'reefer'
  | 'tanker'
  | 'container'
  | 'lowboy'
  | 'step_deck'
  | 'double_drop'
  | 'rgn'
  | 'curtainsider'
  | 'b_double'
  | 'road_train';

// Load Types
export type LoadStatus =
  | 'draft'
  | 'posted'
  | 'matched'
  | 'assigned'
  | 'in_transit'
  | 'delivered'
  | 'completed'
  | 'cancelled';

export interface Location {
  address: string;
  city: string;
  state: string;
  postcode: string;
  country: string;
  latitude?: number;
  longitude?: number;
}

export interface Load {
  id: string;
  shipperId: string;
  carrierId?: string;

  // Load Details
  title: string;
  description?: string;
  reference?: string;

  // Pickup
  pickupLocation: Location;
  pickupDate: Date;
  pickupTimeWindow?: {
    start: string;
    end: string;
  };
  pickupInstructions?: string;

  // Delivery
  deliveryLocation: Location;
  deliveryDate: Date;
  deliveryTimeWindow?: {
    start: string;
    end: string;
  };
  deliveryInstructions?: string;

  // Cargo
  cargoType: string;
  weight: number; // in kg
  weightUnit: 'kg' | 'tonnes';
  dimensions?: {
    length: number;
    width: number;
    height: number;
    unit: 'cm' | 'm';
  };
  palletCount?: number;
  equipmentRequired: EquipmentType;
  isHazmat: boolean;
  isTemperatureControlled: boolean;
  temperatureRange?: {
    min: number;
    max: number;
    unit: 'C' | 'F';
  };

  // Pricing
  budget?: number;
  acceptedPrice?: number;
  platformFee?: number;
  currency: string;

  // Status
  status: LoadStatus;

  // Tracking
  currentLocation?: {
    latitude: number;
    longitude: number;
    updatedAt: Date;
  };
  estimatedArrival?: Date;

  // Timestamps
  createdAt: Date;
  updatedAt: Date;
  postedAt?: Date;
  assignedAt?: Date;
  pickedUpAt?: Date;
  deliveredAt?: Date;
  completedAt?: Date;
}

// Bid Types
export type BidStatus = 'pending' | 'accepted' | 'rejected' | 'withdrawn' | 'expired';

export interface Bid {
  id: string;
  loadId: string;
  carrierId: string;
  amount: number;
  currency: string;
  message?: string;
  estimatedPickupDate?: Date;
  estimatedDeliveryDate?: Date;
  status: BidStatus;
  createdAt: Date;
  updatedAt: Date;
  expiresAt?: Date;
}

// Document Types
export type DocumentType =
  | 'bol' // Bill of Lading
  | 'pod' // Proof of Delivery
  | 'invoice'
  | 'rate_confirmation'
  | 'insurance_certificate'
  | 'other';

export interface Document {
  id: string;
  loadId?: string;
  userId: string;
  type: DocumentType;
  name: string;
  url: string;
  mimeType: string;
  size: number;
  createdAt: Date;
}

// Notification Types
export type NotificationType =
  | 'load_posted'
  | 'bid_received'
  | 'bid_accepted'
  | 'bid_rejected'
  | 'load_assigned'
  | 'load_picked_up'
  | 'load_delivered'
  | 'payment_received'
  | 'message_received'
  | 'system';

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  data?: Record<string, unknown>;
  isRead: boolean;
  createdAt: Date;
}

// Payment Types
export type PaymentStatus = 'pending' | 'processing' | 'completed' | 'failed' | 'refunded';

export interface Payment {
  id: string;
  loadId: string;
  shipperId: string;
  carrierId: string;
  amount: number;
  platformFee: number;
  carrierPayout: number;
  currency: string;
  status: PaymentStatus;
  stripePaymentIntentId?: string;
  paidAt?: Date;
  createdAt: Date;
}

// Review Types
export interface Review {
  id: string;
  loadId: string;
  reviewerId: string;
  revieweeId: string;
  rating: number; // 1-5
  comment?: string;
  createdAt: Date;
}

// API Response Types
export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// Filter Types
export interface LoadFilters {
  status?: LoadStatus[];
  equipmentType?: EquipmentType[];
  pickupState?: string;
  deliveryState?: string;
  pickupDateFrom?: Date;
  pickupDateTo?: Date;
  minWeight?: number;
  maxWeight?: number;
  minBudget?: number;
  maxBudget?: number;
}
