import { z } from 'zod';

const locationSchema = z.object({
  address: z.string().min(1, 'Address is required'),
  city: z.string().min(1, 'City is required'),
  state: z.string().min(1, 'State is required'),
  postcode: z
    .string()
    .min(1, 'Postcode is required')
    .regex(/^\d{4}$/, 'Invalid Australian postcode'),
});

const timeWindowSchema = z.object({
  start: z.string().regex(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Invalid time format'),
  end: z.string().regex(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Invalid time format'),
}).optional();

export const createLoadSchema = z.object({
  // Basic Info
  title: z
    .string()
    .min(1, 'Title is required')
    .min(5, 'Title must be at least 5 characters')
    .max(100, 'Title must be less than 100 characters'),
  description: z.string().max(1000, 'Description must be less than 1000 characters').optional(),
  reference: z.string().max(50, 'Reference must be less than 50 characters').optional(),

  // Pickup
  pickupLocation: locationSchema,
  pickupDate: z.string().min(1, 'Pickup date is required'),
  pickupTimeWindow: timeWindowSchema,
  pickupInstructions: z.string().max(500).optional(),

  // Delivery
  deliveryLocation: locationSchema,
  deliveryDate: z.string().min(1, 'Delivery date is required'),
  deliveryTimeWindow: timeWindowSchema,
  deliveryInstructions: z.string().max(500).optional(),

  // Cargo
  cargoType: z.string().min(1, 'Cargo type is required'),
  weight: z
    .number()
    .min(1, 'Weight must be at least 1')
    .max(100000, 'Weight cannot exceed 100,000'),
  weightUnit: z.enum(['kg', 'tonnes']),
  palletCount: z.number().int().min(0).optional(),
  equipmentRequired: z.enum([
    'flatbed',
    'van',
    'reefer',
    'tanker',
    'container',
    'lowboy',
    'step_deck',
    'double_drop',
    'rgn',
    'curtainsider',
    'b_double',
    'road_train',
  ]),

  // Special Requirements
  isHazmat: z.boolean().default(false),
  isTemperatureControlled: z.boolean().default(false),
  temperatureMin: z.number().optional(),
  temperatureMax: z.number().optional(),

  // Pricing
  budget: z.number().min(0).optional(),
}).refine(
  (data) => {
    const pickup = new Date(data.pickupDate);
    const delivery = new Date(data.deliveryDate);
    return delivery >= pickup;
  },
  {
    message: 'Delivery date must be on or after pickup date',
    path: ['deliveryDate'],
  }
).refine(
  (data) => {
    if (data.isTemperatureControlled) {
      return data.temperatureMin !== undefined && data.temperatureMax !== undefined;
    }
    return true;
  },
  {
    message: 'Temperature range is required for temperature controlled loads',
    path: ['temperatureMin'],
  }
);

export const bidSchema = z.object({
  amount: z
    .number()
    .min(1, 'Amount must be at least $1')
    .max(1000000, 'Amount cannot exceed $1,000,000'),
  message: z.string().max(500, 'Message must be less than 500 characters').optional(),
  estimatedPickupDate: z.string().optional(),
  estimatedDeliveryDate: z.string().optional(),
});

export type CreateLoadFormData = z.infer<typeof createLoadSchema>;
export type BidFormData = z.infer<typeof bidSchema>;
