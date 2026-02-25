import { CustomerForm } from "@/components/CustomerForm"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Toaster } from "@/components/ui/toaster"
import { FormData } from "@/lib/validations"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, Package, Users, CheckCircle } from "lucide-react"

function App() {
  const handleForm1Submit = async (data: FormData) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    console.log("Form 1 submitted:", data)
    
    // Here you would typically send the data to your backend
    // Example: await api.submitCustomerForm(data)
  }

  const handleForm2Submit = async (data: FormData) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    console.log("Form 2 submitted:", data)
    
    // Here you would typically send the data to your backend
    // Example: await api.submitOrderForm(data)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <FileText className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">FormFlow</h1>
                <p className="text-sm text-muted-foreground">Professional Form Management</p>
              </div>
            </div>
            
            <div className="hidden md:flex items-center space-x-6 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>WCAG 2.1 Compliant</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4 text-blue-500" />
                <span>Responsive Design</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Customer Information Forms
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Streamlined forms with comprehensive validation, accessibility features, and responsive design. 
            Built with React, Shadcn UI, and Tailwind CSS.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="text-center">
            <CardHeader>
              <div className="mx-auto h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <CheckCircle className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-lg">Form Validation</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Real-time validation with comprehensive error handling and user-friendly feedback.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <div className="mx-auto h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-lg">Accessibility First</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                WCAG 2.1 AA compliant with keyboard navigation, screen reader support, and focus management.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <div className="mx-auto h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Package className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-lg">Responsive Design</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Optimized for all devices with mobile-first approach and touch-friendly interactions.
              </CardDescription>
            </CardContent>
          </Card>
        </div>

        {/* Forms Section */}
        <div className="max-w-6xl mx-auto">
          <Tabs defaultValue="customer-form" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger 
                value="customer-form" 
                className="text-base py-3"
              >
                Customer Registration
              </TabsTrigger>
              <TabsTrigger 
                value="order-form" 
                className="text-base py-3"
              >
                Order Information
              </TabsTrigger>
            </TabsList>

            <TabsContent value="customer-form" className="space-y-6">
              <CustomerForm
                title="Customer Registration Form"
                description="Please provide your personal information and addresses for account setup. All fields marked with * are required."
                onSubmit={handleForm1Submit}
              />
            </TabsContent>

            <TabsContent value="order-form" className="space-y-6">
              <CustomerForm
                title="Order Information Form"
                description="Enter your details for order processing and delivery. Ensure all information is accurate to avoid shipping delays."
                onSubmit={handleForm2Submit}
                initialData={{
                  firstName: "",
                  lastName: "",
                  invoiceAddress: {
                    street: "",
                    city: "",
                    state: "",
                    zipCode: "",
                    country: "United States"
                  },
                  shippingAddress: {
                    street: "",
                    city: "",
                    state: "",
                    zipCode: "",
                    country: "United States"
                  }
                }}
              />
            </TabsContent>
          </Tabs>
        </div>

        {/* Footer Information */}
        <div className="mt-16 text-center">
          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle className="text-lg">Development Notes</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-2">
              <p>
                This application demonstrates best practices for form development including:
              </p>
              <ul className="list-disc list-inside space-y-1 text-left max-w-md mx-auto">
                <li>Comprehensive form validation with Zod schema</li>
                <li>Accessibility compliance (WCAG 2.1 AA)</li>
                <li>Responsive design for all screen sizes</li>
                <li>Error handling and user feedback</li>
                <li>Clean, maintainable code structure</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </main>

      <Toaster />
    </div>
  )
}

export default App
