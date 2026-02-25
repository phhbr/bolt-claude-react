# FormFlow - Professional React Forms Application

A comprehensive React application featuring two professional forms with Shadcn UI components, Tailwind CSS styling, and complete accessibility compliance. Built with modern best practices for form validation, responsive design, and user experience.

## 🚀 Features

### Core Functionality
- **Two Complete Forms**: Customer Registration and Order Information forms
- **Comprehensive Validation**: Real-time validation with Zod schema
- **Accessibility First**: WCAG 2.1 AA compliant with full keyboard navigation
- **Responsive Design**: Mobile-first approach with seamless desktop experience
- **Professional UI**: Beautiful Shadcn UI components with Tailwind CSS

### Form Fields
Each form includes:
- **Personal Information**: First Name, Last Name
- **Invoice Address**: Street, City, State, ZIP Code, Country
- **Shipping Address**: Street, City, State, ZIP Code, Country
- **Smart Features**: "Same as invoice address" checkbox functionality

### Technical Features
- **TypeScript**: Full type safety throughout the application
- **React Hook Form**: Efficient form state management
- **Zod Validation**: Schema-based validation with detailed error messages
- **Toast Notifications**: User feedback for form submissions
- **Error Handling**: Comprehensive error states and recovery
- **Clean Architecture**: Modular, reusable components

## 🛠️ Technology Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Shadcn UI** - High-quality, accessible components
- **Tailwind CSS** - Utility-first CSS framework
- **React Hook Form** - Performant form library
- **Zod** - TypeScript-first schema validation
- **Radix UI** - Unstyled, accessible UI primitives
- **Lucide React** - Beautiful, customizable icons

## 📦 Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Step-by-Step Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

4. **Preview Production Build**
   ```bash
   npm run preview
   ```

## 🏗️ Project Structure

```
src/
├── components/
│   ├── ui/                 # Shadcn UI components
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── label.tsx
│   │   ├── card.tsx
│   │   ├── tabs.tsx
│   │   ├── toast.tsx
│   │   └── toaster.tsx
│   ├── AddressForm.tsx     # Reusable address form component
│   └── CustomerForm.tsx    # Main form component
├── lib/
│   ├── utils.ts           # Utility functions
│   └── validations.ts     # Zod schemas and validation
├── hooks/
│   └── use-toast.ts       # Toast notification hook
├── App.tsx                # Main application component
├── main.tsx              # Application entry point
└── index.css             # Global styles and CSS variables
```

## 🎨 Component Usage

### CustomerForm Component

```typescript
import { CustomerForm } from "@/components/CustomerForm"
import { FormData } from "@/lib/validations"

function MyApp() {
  const handleSubmit = async (data: FormData) => {
    // Handle form submission
    console.log("Form data:", data)
  }

  return (
    <CustomerForm
      title="Customer Registration"
      description="Please fill out your information"
      onSubmit={handleSubmit}
      initialData={{ firstName: "John" }} // Optional
    />
  )
}
```

### AddressForm Component

```typescript
import { AddressForm } from "@/components/AddressForm"
import { useForm } from "react-hook-form"

function MyForm() {
  const form = useForm<FormData>()

  return (
    <AddressForm
      form={form}
      type="invoiceAddress"
      title="Billing Address"
      disabled={false}
    />
  )
}
```

## 🔧 Form Validation

### Validation Schema

The application uses Zod for comprehensive validation:

```typescript
// Personal Information
firstName: z.string()
  .min(1, "First name is required")
  .max(50, "Must be less than 50 characters")
  .regex(/^[a-zA-Z\s'-]+$/, "Only letters, spaces, hyphens, and apostrophes allowed")

// Address Validation
zipCode: z.string()
  .min(5, "ZIP code must be at least 5 characters")
  .regex(/^\d{5}(-\d{4})?$/, "Invalid ZIP code format")
```

### Real-time Validation

- **On Blur**: Fields validate when user leaves the input
- **On Submit**: Complete form validation before submission
- **Visual Feedback**: Error states with red borders and messages
- **Accessibility**: ARIA attributes for screen readers

## ♿ Accessibility Features

### WCAG 2.1 AA Compliance

- **Keyboard Navigation**: Full keyboard support with logical tab order
- **Screen Reader Support**: Proper ARIA labels and descriptions
- **Focus Management**: Visible focus indicators and proper focus flow
- **Color Contrast**: Minimum 4.5:1 contrast ratio for all text
- **Error Handling**: Clear error messages with ARIA live regions

### Accessibility Implementation

```typescript
// Proper labeling
<Label htmlFor="firstName">First Name *</Label>
<Input
  id="firstName"
  aria-invalid={!!errors.firstName}
  aria-describedby={errors.firstName ? "firstName-error" : undefined}
/>

// Error messages with ARIA
{errors.firstName && (
  <p id="firstName-error" className="text-destructive" role="alert">
    {errors.firstName.message}
  </p>
)}
```

## 📱 Responsive Design

### Breakpoint Strategy

- **Mobile First**: Base styles for mobile devices
- **sm (640px+)**: Small tablets and large phones
- **md (768px+)**: Tablets and small desktops
- **lg (1024px+)**: Desktops and large screens

### Responsive Grid System

```css
/* Mobile: Single column */
.grid-cols-1

/* Tablet+: Two columns */
.sm:grid-cols-2

/* Desktop: Optimized layouts */
.lg:grid-cols-3
```

## 🧪 Testing the Application

### Manual Testing Checklist

#### Form Validation
- [ ] Submit empty form - should show validation errors
- [ ] Enter invalid email format - should show email error
- [ ] Enter invalid ZIP code - should show format error
- [ ] Fill all required fields - should submit successfully

#### Accessibility Testing
- [ ] Navigate entire form using only keyboard
- [ ] Test with screen reader (NVDA, JAWS, or VoiceOver)
- [ ] Verify focus indicators are visible
- [ ] Check color contrast with accessibility tools

#### Responsive Testing
- [ ] Test on mobile devices (320px - 768px)
- [ ] Test on tablets (768px - 1024px)
- [ ] Test on desktop (1024px+)
- [ ] Verify touch targets are at least 44px

#### Browser Testing
- [ ] Chrome/Chromium
- [ ] Firefox
- [ ] Safari
- [ ] Edge

## 🎯 Best Practices Implemented

### Code Organization
- **Single Responsibility**: Each component has a clear, focused purpose
- **Reusability**: Components designed for reuse across the application
- **Type Safety**: Full TypeScript coverage with strict mode
- **Clean Architecture**: Clear separation of concerns

### Performance Optimization
- **Lazy Loading**: Components loaded only when needed
- **Memoization**: Expensive operations cached appropriately
- **Bundle Optimization**: Tree shaking and code splitting
- **Efficient Re-renders**: Optimized React Hook Form usage

### User Experience
- **Progressive Enhancement**: Works without JavaScript
- **Error Recovery**: Clear paths to fix validation errors
- **Loading States**: Visual feedback during form submission
- **Success Feedback**: Toast notifications for completed actions

## 🔧 Customization Guide

### Theming

Modify the CSS variables in `src/index.css`:

```css
:root {
  --primary: 221.2 83.2% 53.3%;
  --secondary: 210 40% 96%;
  --accent: 210 40% 96%;
  /* ... other variables */
}
```

### Adding New Validation Rules

Extend the validation schema in `src/lib/validations.ts`:

```typescript
export const formSchema = z.object({
  // Existing fields...
  email: z.string().email("Invalid email address"),
  phone: z.string().regex(/^\d{10}$/, "Phone must be 10 digits"),
})
```

### Custom Components

Create new form components following the established patterns:

```typescript
interface CustomFieldProps {
  form: UseFormReturn<FormData>
  name: keyof FormData
  label: string
}

export function CustomField({ form, name, label }: CustomFieldProps) {
  const { register, formState: { errors } } = form
  
  return (
    <div className="space-y-2">
      <Label htmlFor={name}>{label}</Label>
      <Input id={name} {...register(name)} />
      {errors[name] && (
        <p className="text-destructive text-sm">
          {errors[name]?.message}
        </p>
      )}
    </div>
  )
}
```

## 🚀 Deployment

### Build Process

```bash
# Install dependencies
npm install

# Run type checking
npm run lint

# Build for production
npm run build

# Test production build locally
npm run preview
```

### Environment Variables

Create `.env.local` for environment-specific configuration:

```env
VITE_API_URL=https://api.example.com
VITE_APP_NAME=FormFlow
```

## 📚 Additional Resources

### Documentation
- [React Hook Form Documentation](https://react-hook-form.com/)
- [Zod Documentation](https://zod.dev/)
- [Shadcn UI Documentation](https://ui.shadcn.com/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)

### Accessibility Resources
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)
- [WebAIM Accessibility Checker](https://webaim.org/)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push to branch: `git push origin feature/new-feature`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **Shadcn** for the beautiful UI component library
- **Vercel** for the excellent development tools
- **Radix UI** for accessible primitives
- **Tailwind Labs** for the utility-first CSS framework

---

**Built with ❤️ using React, TypeScript, and modern web technologies.**
