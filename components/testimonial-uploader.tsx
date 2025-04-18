"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { FileText, Instagram, Presentation, Upload, Loader2, Plus } from "lucide-react"

export default function TestimonialUploader() {
  const [testimonials, setTestimonials] = useState<string[]>([""])
  const [customerNames, setCustomerNames] = useState<string[]>([""])
  const [companyNames, setCompanyNames] = useState<string[]>([""])
  const [selectedFormats, setSelectedFormats] = useState({
    social: true,
    case: false,
    deck: false,
  })
  const [isUploading, setIsUploading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleAddTestimonial = () => {
    setTestimonials([...testimonials, ""])
    setCustomerNames([...customerNames, ""])
    setCompanyNames([...companyNames, ""])
  }

  const handleTestimonialChange = (index: number, value: string) => {
    const newTestimonials = [...testimonials]
    newTestimonials[index] = value
    setTestimonials(newTestimonials)
  }

  const handleCustomerNameChange = (index: number, value: string) => {
    const newCustomerNames = [...customerNames]
    newCustomerNames[index] = value
    setCustomerNames(newCustomerNames)
  }

  const handleCompanyNameChange = (index: number, value: string) => {
    const newCompanyNames = [...companyNames]
    newCompanyNames[index] = value
    setCompanyNames(newCompanyNames)
  }

  const handleRemoveTestimonial = (index: number) => {
    if (testimonials.length > 1) {
      const newTestimonials = [...testimonials]
      newTestimonials.splice(index, 1)
      setTestimonials(newTestimonials)

      const newCustomerNames = [...customerNames]
      newCustomerNames.splice(index, 1)
      setCustomerNames(newCustomerNames)

      const newCompanyNames = [...companyNames]
      newCompanyNames.splice(index, 1)
      setCompanyNames(newCompanyNames)
    }
  }

  const handleUpload = () => {
    setIsUploading(true)

    // Simulate upload and processing
    setTimeout(() => {
      setIsUploading(false)
      setIsSuccess(true)

      // Reset success message after 3 seconds
      setTimeout(() => {
        setIsSuccess(false)
      }, 3000)
    }, 2000)
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Upload Testimonials</CardTitle>
          <CardDescription>Add customer testimonials to transform into marketing assets</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="space-y-4 p-4 border rounded-lg">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor={`customer-${index}`}>Customer Name</Label>
                  <Input
                    id={`customer-${index}`}
                    value={customerNames[index]}
                    onChange={(e) => handleCustomerNameChange(index, e.target.value)}
                    placeholder="e.g. John Smith"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor={`company-${index}`}>Company</Label>
                  <Input
                    id={`company-${index}`}
                    value={companyNames[index]}
                    onChange={(e) => handleCompanyNameChange(index, e.target.value)}
                    placeholder="e.g. Innovatech Inc."
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor={`testimonial-${index}`}>Testimonial</Label>
                <Textarea
                  id={`testimonial-${index}`}
                  value={testimonial}
                  onChange={(e) => handleTestimonialChange(index, e.target.value)}
                  placeholder="Paste the customer testimonial here..."
                  className="min-h-[100px]"
                />
              </div>
              {testimonials.length > 1 && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleRemoveTestimonial(index)}
                  className="text-red-500 hover:text-red-700"
                >
                  Remove
                </Button>
              )}
            </div>
          ))}

          <Button variant="outline" onClick={handleAddTestimonial} className="w-full gap-2">
            <Plus className="h-4 w-4" /> Add Another Testimonial
          </Button>

          <div className="space-y-2 mt-4">
            <Label>Output Formats</Label>
            <div className="flex flex-col gap-2">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="social"
                  checked={selectedFormats.social}
                  onCheckedChange={(checked) => setSelectedFormats({ ...selectedFormats, social: checked === true })}
                />
                <Label htmlFor="social" className="flex items-center gap-2">
                  <Instagram className="h-4 w-4" /> Social Media Posts
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="case"
                  checked={selectedFormats.case}
                  onCheckedChange={(checked) => setSelectedFormats({ ...selectedFormats, case: checked === true })}
                />
                <Label htmlFor="case" className="flex items-center gap-2">
                  <FileText className="h-4 w-4" /> Case Studies
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="deck"
                  checked={selectedFormats.deck}
                  onCheckedChange={(checked) => setSelectedFormats({ ...selectedFormats, deck: checked === true })}
                />
                <Label htmlFor="deck" className="flex items-center gap-2">
                  <Presentation className="h-4 w-4" /> Sales Deck Slides
                </Label>
              </div>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button
            onClick={handleUpload}
            disabled={isUploading || testimonials.every((t) => !t.trim())}
            className="gap-2"
          >
            {isUploading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <Upload className="h-4 w-4" />
                {isSuccess ? "Success!" : "Transform Testimonials"}
              </>
            )}
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
