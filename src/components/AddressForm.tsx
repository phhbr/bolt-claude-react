import { UseFormReturn } from "react-hook-form"
import { FormData } from "@/lib/validations"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

interface AddressFormProps {
  form: UseFormReturn<FormData>
  type: "invoiceAddress" | "shippingAddress"
  title: string
  disabled?: boolean
}

export function AddressForm({ form, type, title, disabled = false }: AddressFormProps) {
  const {
    register,
    formState: { errors },
  } = form

  const addressErrors = errors[type]

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-foreground">{title}</h3>
      
      <div className="grid grid-cols-1 gap-4">
        {/* Street Address */}
        <div className="space-y-2">
          <Label 
            htmlFor={`${type}.street`}
            className={cn(
              "text-sm font-medium",
              addressErrors?.street && "text-destructive"
            )}
          >
            Street Address *
          </Label>
          <Input
            id={`${type}.street`}
            type="text"
            placeholder="123 Main Street"
            disabled={disabled}
            className={cn(
              "transition-colors",
              addressErrors?.street && "border-destructive focus-visible:ring-destructive"
            )}
            aria-invalid={!!addressErrors?.street}
            aria-describedby={addressErrors?.street ? `${type}.street-error` : undefined}
            {...register(`${type}.street`)}
          />
          {addressErrors?.street && (
            <p 
              id={`${type}.street-error`}
              className="text-sm text-destructive"
              role="alert"
            >
              {addressErrors.street.message}
            </p>
          )}
        </div>

        {/* City and State */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label 
              htmlFor={`${type}.city`}
              className={cn(
                "text-sm font-medium",
                addressErrors?.city && "text-destructive"
              )}
            >
              City *
            </Label>
            <Input
              id={`${type}.city`}
              type="text"
              placeholder="New York"
              disabled={disabled}
              className={cn(
                "transition-colors",
                addressErrors?.city && "border-destructive focus-visible:ring-destructive"
              )}
              aria-invalid={!!addressErrors?.city}
              aria-describedby={addressErrors?.city ? `${type}.city-error` : undefined}
              {...register(`${type}.city`)}
            />
            {addressErrors?.city && (
              <p 
                id={`${type}.city-error`}
                className="text-sm text-destructive"
                role="alert"
              >
                {addressErrors.city.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label 
              htmlFor={`${type}.state`}
              className={cn(
                "text-sm font-medium",
                addressErrors?.state && "text-destructive"
              )}
            >
              State *
            </Label>
            <Input
              id={`${type}.state`}
              type="text"
              placeholder="NY"
              disabled={disabled}
              className={cn(
                "transition-colors",
                addressErrors?.state && "border-destructive focus-visible:ring-destructive"
              )}
              aria-invalid={!!addressErrors?.state}
              aria-describedby={addressErrors?.state ? `${type}.state-error` : undefined}
              {...register(`${type}.state`)}
            />
            {addressErrors?.state && (
              <p 
                id={`${type}.state-error`}
                className="text-sm text-destructive"
                role="alert"
              >
                {addressErrors.state.message}
              </p>
            )}
          </div>
        </div>

        {/* ZIP Code and Country */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label 
              htmlFor={`${type}.zipCode`}
              className={cn(
                "text-sm font-medium",
                addressErrors?.zipCode && "text-destructive"
              )}
            >
              ZIP Code *
            </Label>
            <Input
              id={`${type}.zipCode`}
              type="text"
              placeholder="12345"
              disabled={disabled}
              className={cn(
                "transition-colors",
                addressErrors?.zipCode && "border-destructive focus-visible:ring-destructive"
              )}
              aria-invalid={!!addressErrors?.zipCode}
              aria-describedby={addressErrors?.zipCode ? `${type}.zipCode-error` : undefined}
              {...register(`${type}.zipCode`)}
            />
            {addressErrors?.zipCode && (
              <p 
                id={`${type}.zipCode-error`}
                className="text-sm text-destructive"
                role="alert"
              >
                {addressErrors.zipCode.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label 
              htmlFor={`${type}.country`}
              className={cn(
                "text-sm font-medium",
                addressErrors?.country && "text-destructive"
              )}
            >
              Country *
            </Label>
            <Input
              id={`${type}.country`}
              type="text"
              placeholder="United States"
              disabled={disabled}
              className={cn(
                "transition-colors",
                addressErrors?.country && "border-destructive focus-visible:ring-destructive"
              )}
              aria-invalid={!!addressErrors?.country}
              aria-describedby={addressErrors?.country ? `${type}.country-error` : undefined}
              {...register(`${type}.country`)}
            />
            {addressErrors?.country && (
              <p 
                id={`${type}.country-error`}
                className="text-sm text-destructive"
                role="alert"
              >
                {addressErrors.country.message}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
