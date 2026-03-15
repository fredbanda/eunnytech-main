"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Loader2 } from "lucide-react"

const inquirySchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  company: z.string().optional(),
  projectType: z.string().min(1, "Please select a project type"),
  budget: z.string().min(1, "Please select a budget range"),
  timeline: z.string().min(1, "Please select a timeline"),
  description: z.string().min(20, "Please provide more details about your project"),
  services: z.array(z.string()).min(1, "Please select at least one service"),
})

type InquiryFormData = z.infer<typeof inquirySchema>

const projectTypes = [
  { value: "new", label: "New Project (Greenfield)" },
  { value: "modernization", label: "Legacy Modernization" },
  { value: "enhancement", label: "Feature Enhancement" },
  { value: "maintenance", label: "Maintenance & Support" },
  { value: "consulting", label: "Technical Consulting" },
]

const budgetRanges = [
  { value: "under-50k", label: "Under R50,000" },
  { value: "50k-150k", label: "R50,000 - R150,000" },
  { value: "150k-500k", label: "R150,000 - R500,000" },
  { value: "500k-1m", label: "R500,000 - R1,000,000" },
  { value: "over-1m", label: "Over R1,000,000" },
  { value: "not-sure", label: "Not Sure Yet" },
]

const timelines = [
  { value: "asap", label: "As soon as possible" },
  { value: "1-3-months", label: "1-3 months" },
  { value: "3-6-months", label: "3-6 months" },
  { value: "6-12-months", label: "6-12 months" },
  { value: "flexible", label: "Flexible" },
]

const serviceOptions = [
  { id: "web-development", label: "Web Development" },
  { id: "data-engineering", label: "Data Engineering" },
  { id: "devops", label: "DevOps & Cloud" },
  { id: "low-code", label: "Low-Code Solutions" },
  { id: "legacy", label: "Legacy Modernization" },
  { id: "mobile", label: "Mobile Development" },
]

export function ProjectInquiryForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [selectedServices, setSelectedServices] = useState<string[]>([])

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<InquiryFormData>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      services: [],
    },
  })

  function handleServiceToggle(serviceId: string) {
    const newServices = selectedServices.includes(serviceId)
      ? selectedServices.filter((s) => s !== serviceId)
      : [...selectedServices, serviceId]
    setSelectedServices(newServices)
    setValue("services", newServices)
  }

  async function onSubmit(data: InquiryFormData) {
    setIsSubmitting(true)

    try {
      const response = await fetch("/api/project-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        throw new Error("Failed to submit inquiry")
      }

      toast.success("Inquiry submitted successfully! We'll be in touch soon.")
      reset()
      setSelectedServices([])
    } catch {
      toast.error("Failed to submit inquiry. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      {/* Personal Info */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Your Information</h3>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-medium">
              Name <span className="text-destructive">*</span>
            </label>
            <Input
              id="name"
              placeholder="John Doe"
              {...register("name")}
              className={errors.name ? "border-destructive" : ""}
            />
            {errors.name && (
              <p className="text-sm text-destructive">{errors.name.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium">
              Email <span className="text-destructive">*</span>
            </label>
            <Input
              id="email"
              type="email"
              placeholder="john@example.com"
              {...register("email")}
              className={errors.email ? "border-destructive" : ""}
            />
            {errors.email && (
              <p className="text-sm text-destructive">{errors.email.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="phone" className="text-sm font-medium">
              Phone
            </label>
            <Input
              id="phone"
              type="tel"
              placeholder="+27 81 234 5678"
              {...register("phone")}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="company" className="text-sm font-medium">
              Company
            </label>
            <Input
              id="company"
              placeholder="Your Company"
              {...register("company")}
            />
          </div>
        </div>
      </div>

      {/* Project Details */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Project Details</h3>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          <div className="space-y-2">
            <label className="text-sm font-medium">
              Project Type <span className="text-destructive">*</span>
            </label>
            <Select onValueChange={(value) => setValue("projectType", value)}>
              <SelectTrigger className={errors.projectType ? "border-destructive" : ""}>
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                {projectTypes.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.projectType && (
              <p className="text-sm text-destructive">{errors.projectType.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">
              Budget Range <span className="text-destructive">*</span>
            </label>
            <Select onValueChange={(value) => setValue("budget", value)}>
              <SelectTrigger className={errors.budget ? "border-destructive" : ""}>
                <SelectValue placeholder="Select budget" />
              </SelectTrigger>
              <SelectContent>
                {budgetRanges.map((range) => (
                  <SelectItem key={range.value} value={range.value}>
                    {range.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.budget && (
              <p className="text-sm text-destructive">{errors.budget.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">
              Timeline <span className="text-destructive">*</span>
            </label>
            <Select onValueChange={(value) => setValue("timeline", value)}>
              <SelectTrigger className={errors.timeline ? "border-destructive" : ""}>
                <SelectValue placeholder="Select timeline" />
              </SelectTrigger>
              <SelectContent>
                {timelines.map((timeline) => (
                  <SelectItem key={timeline.value} value={timeline.value}>
                    {timeline.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.timeline && (
              <p className="text-sm text-destructive">{errors.timeline.message}</p>
            )}
          </div>
        </div>
      </div>

      {/* Services */}
      <div>
        <h3 className="text-lg font-semibold mb-4">
          Services Needed <span className="text-destructive">*</span>
        </h3>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {serviceOptions.map((service) => (
            <div key={service.id} className="flex items-center space-x-2">
              <Checkbox
                id={service.id}
                checked={selectedServices.includes(service.id)}
                onCheckedChange={() => handleServiceToggle(service.id)}
              />
              <label
                htmlFor={service.id}
                className="text-sm font-medium cursor-pointer"
              >
                {service.label}
              </label>
            </div>
          ))}
        </div>
        {errors.services && (
          <p className="text-sm text-destructive mt-2">{errors.services.message}</p>
        )}
      </div>

      {/* Description */}
      <div className="space-y-2">
        <label htmlFor="description" className="text-sm font-medium">
          Project Description <span className="text-destructive">*</span>
        </label>
        <Textarea
          id="description"
          placeholder="Tell us about your project goals, current challenges, and what success looks like for you..."
          rows={6}
          {...register("description")}
          className={errors.description ? "border-destructive" : ""}
        />
        {errors.description && (
          <p className="text-sm text-destructive">{errors.description.message}</p>
        )}
      </div>

      <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Submitting...
          </>
        ) : (
          "Submit Inquiry"
        )}
      </Button>
    </form>
  )
}
