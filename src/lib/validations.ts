import { z } from "zod"

// Address schema for reusability
const addressSchema = z.object({
  street: z.string().min(1, "Street address is required").max(100, "Street address must be less than 100 characters"),
  city: z.string().min(1, "City is required").max(50, "City must be less than 50 characters"),
  state: z.string().min(1, "State is required").max(50, "State must be less than 50 characters"),
  zipCode: z.string()
    .min(5, "ZIP code must be at least 5 characters")
    .max(10, "ZIP code must be less than 10 characters")
    .regex(/^\d{5}(-\d{4})?$/, "Invalid ZIP code format (e.g., 12345 or 12345-6789)"),
  country: z.string().min(1, "Country is required").max(50, "Country must be less than 50 characters"),
})

// Main form schema
export const formSchema = z.object({
  firstName: z.string()
    .min(1, "First name is required")
    .max(50, "First name must be less than 50 characters")
    .regex(/^[a-zA-Z\s'-]+$/, "First name can only contain letters, spaces, hyphens, and apostrophes"),
  
  lastName: z.string()
    .min(1, "Last name is required")
    .max(50, "Last name must be less than 50 characters")
    .regex(/^[a-zA-Z\s'-]+$/, "Last name can only contain letters, spaces, hyphens, and apostrophes"),
  
  invoiceAddress: addressSchema,
  shippingAddress: addressSchema,
  
  // Optional field to indicate if shipping address is same as invoice address
  sameAsInvoice: z.boolean().optional(),
})

export type FormData = z.infer<typeof formSchema>

// Individual field validation functions for real-time validation
export const validateName = (name: string) => {
  if (!name.trim()) return "This field is required"
  if (name.length > 50) return "Must be less than 50 characters"
  if (!/^[a-zA-Z\s'-]+$/.test(name)) return "Can only contain letters, spaces, hyphens, and apostrophes"
  return null
}

export const validateStreet = (street: string) => {
  if (!street.trim()) return "Street address is required"
  if (street.length > 100) return "Must be less than 100 characters"
  return null
}

export const validateCity = (city: string) => {
  if (!city.trim()) return "City is required"
  if (city.length > 50) return "Must be less than 50 characters"
  return null
}

export const validateState = (state: string) => {
  if (!state.trim()) return "State is required"
  if (state.length > 50) return "Must be less than 50 characters"
  return null
}

export const validateZipCode = (zipCode: string) => {
  if (!zipCode.trim()) return "ZIP code is required"
  if (zipCode.length < 5) return "ZIP code must be at least 5 characters"
  if (zipCode.length > 10) return "ZIP code must be less than 10 characters"
  if (!/^\d{5}(-\d{4})?$/.test(zipCode)) return "Invalid ZIP code format (e.g., 12345 or 12345-6789)"
  return null
}

export const validateCountry = (country: string) => {
  if (!country.trim()) return "Country is required"
  if (country.length > 50) return "Must be less than 50 characters"
  return null
}
