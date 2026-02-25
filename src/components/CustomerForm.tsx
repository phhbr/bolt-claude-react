import { useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { FormData, formSchema } from "@/lib/validations"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AddressForm } from "@/components/AddressForm"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"

interface CustomerFormProps {
  title: string
  description: string
  onSubmit: (data: FormData) => void
  initialData?: Partial<FormData>
}

export function CustomerForm({ title, description, onSubmit, initialData }: CustomerFormProps) {
  const { toast } = useToast()
  
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      sameAsInvoice: false,
      invoiceAddress: {
        street: "",
        city: "",
        state: "",
        zipCode: "",
        country: "",
      },
      shippingAddress: {
        street: "",
        city: "",
        state: "",
        zipCode: "",
        country: "",
      },
      ...initialData,
    },
    mode: "onBlur", // Validate on blur for better UX
  })

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
    setValue,
    reset,
  } = form

  const sameAsInvoice = watch("sameAsInvoice")
  const invoiceAddress = watch("invoiceAddress")

  // Copy invoice address to shipping address when checkbox is checked
  useEffect(() => {
    if (sameAsInvoice && invoiceAddress) {
      setValue("shippingAddress.street", invoiceAddress.street)
      setValue("shippingAddress.city", invoiceAddress.city)
      setValue("shippingAddress.state", invoiceAddress.state)
      setValue("shippingAddress.zipCode", invoiceAddress.zipCode)
      setValue("shippingAddress.country", invoiceAddress.country)
    }
  }, [sameAsInvoice, invoiceAddress, setValue])

  const handleFormSubmit = async (data: FormData) => {
    try {
      await onSubmit(data)
      toast({
        title: "Success!",
        description: "Form submitted successfully.",
        variant: "default",
      })
      reset() // Reset form after successful submission
    } catch (error) {
      toast({
        title: "Error",
        description: "There was an error submitting the form. Please try again.",
        variant: "destructive",
      })
    }
  }

  const handleReset = () => {
    reset()
    toast({
      title: "Form Reset",
      description: "All form fields have been cleared.",
      variant: "default",
    })
  }

  return (
    <Card className="w-full max-w-4xl mx-auto shadow-lg">
      <CardHeader className="space-y-2">
        <CardTitle className="text-2xl font-bold">{title}</CardTitle>
        <CardDescription className="text-base">{description}</CardDescription>
      </CardHeader>
      
      <CardContent>
        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-8" noValidate>
          {/* Personal Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground">Personal Information</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label 
                  htmlFor="firstName"
                  className={cn(
                    "text-sm font-medium",
                    errors.firstName && "text-destructive"
                  )}
                >
                  First Name *
                </Label>
                <Input
                  id="firstName"
                  type="text"
                  placeholder="John"
                  className={cn(
                    "transition-colors",
                    errors.firstName && "border-destructive focus-visible:ring-destructive"
                  )}
                  aria-invalid={!!errors.firstName}
                  aria-describedby={errors.firstName ? "firstName-error" : undefined}
                  {...register("firstName")}
                />
                {errors.firstName && (
                  <p 
                    id="firstName-error"
                    className="text-sm text-destructive"
                    role="alert"
                  >
                    {errors.firstName.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label 
                  htmlFor="lastName"
                  className={cn(
                    "text-sm font-medium",
                    errors.lastName && "text-destructive"
                  )}
                >
                  Last Name *
                </Label>
                <Input
                  id="lastName"
                  type="text"
                  placeholder="Doe"
                  className={cn(
                    "transition-colors",
                    errors.lastName && "border-destructive focus-visible:ring-destructive"
                  )}
                  aria-invalid={!!errors.lastName}
                  aria-describedby={errors.lastName ? "lastName-error" : undefined}
                  {...register("lastName")}
                />
                {errors.lastName && (
                  <p 
                    id="lastName-error"
                    className="text-sm text-destructive"
                    role="alert"
                  >
                    {errors.lastName.message}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Invoice Address */}
          <AddressForm
            form={form}
            type="invoiceAddress"
            title="Invoice Address"
          />

          {/* Shipping Address */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <input
                id="sameAsInvoice"
                type="checkbox"
                className="h-4 w-4 rounded border-input text-primary focus:ring-2 focus:ring-primary focus:ring-offset-2"
                {...register("sameAsInvoice")}
              />
              <Label 
                htmlFor="sameAsInvoice"
                className="text-sm font-medium cursor-pointer"
              >
                Shipping address is the same as invoice address
              </Label>
            </div>

            <AddressForm
              form={form}
              type="shippingAddress"
              title="Shipping Address"
              disabled={sameAsInvoice}
            />
          </div>

          {/* Form Actions */}
          <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t">
            <Button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 sm:flex-none sm:min-w-[120px]"
            >
              {isSubmitting ? "Submitting..." : "Submit Form"}
            </Button>
            
            <Button
              type="button"
              variant="outline"
              onClick={handleReset}
              disabled={isSubmitting}
              className="flex-1 sm:flex-none sm:min-w-[120px]"
            >
              Reset Form
            </Button>
          </div>

          {/* Form Status */}
          <div className="text-sm text-muted-foreground">
            <p>* Required fields</p>
            {Object.keys(errors).length > 0 && (
              <p className="text-destructive mt-1">
                Please correct the errors above before submitting.
              </p>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
