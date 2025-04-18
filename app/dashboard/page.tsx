import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FileText, Instagram, Presentation, Upload, Plus, Users } from "lucide-react"
import TestimonialUploader from "@/components/testimonial-uploader"

export default function DashboardPage() {
  return (
    <div className="min-h-screen">
      <div className="container py-6 flex-1">
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
            <Button className="gap-2">
              <Plus className="h-4 w-4" /> New Project
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Transformations</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">127</div>
                <p className="text-xs text-muted-foreground">+22% from last month</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Testimonials</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">45</div>
                <p className="text-xs text-muted-foreground">12 added this month</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Usage</CardTitle>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  className="h-4 w-4 text-muted-foreground"
                >
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">127/200</div>
                <p className="text-xs text-muted-foreground">Professional plan</p>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="upload" className="space-y-4">
            <TabsList>
              <TabsTrigger value="upload" className="gap-2">
                <Upload className="h-4 w-4" />
                Upload Testimonials
              </TabsTrigger>
              <TabsTrigger value="recent" className="gap-2">
                <FileText className="h-4 w-4" />
                Recent Transformations
              </TabsTrigger>
            </TabsList>
            <TabsContent value="upload" className="space-y-4">
              <TestimonialUploader />
            </TabsContent>
            <TabsContent value="recent" className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {[
                  {
                    customer: "Sarah Johnson",
                    company: "Swiss Corp",
                    date: "2 days ago",
                    formats: ["social", "case"],
                  },
                  {
                    customer: "Michael Chen",
                    company: "Innovatech Solutions",
                    date: "3 days ago",
                    formats: ["social", "deck", "case"],
                  },
                  {
                    customer: "Emily Rodriguez",
                    company: "Global Tech",
                    date: "1 week ago",
                    formats: ["social"],
                  },
                  {
                    customer: "David Kim",
                    company: "Innovate Inc",
                    date: "1 week ago",
                    formats: ["case", "deck"],
                  },
                  {
                    customer: "Jessica Lee",
                    company: "Future Systems",
                    date: "2 weeks ago",
                    formats: ["social", "case"],
                  },
                  {
                    customer: "Robert Taylor",
                    company: "Smart Solutions",
                    date: "3 weeks ago",
                    formats: ["deck"],
                  },
                ].map((item, i) => (
                  <Card key={i}>
                    <CardHeader>
                      <CardTitle>{item.customer}</CardTitle>
                      <CardDescription>{item.company}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex gap-2">
                        {item.formats.includes("social") && (
                          <div className="rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-800 flex items-center gap-1">
                            <Instagram className="h-3 w-3" />
                            Social
                          </div>
                        )}
                        {item.formats.includes("case") && (
                          <div className="rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800 flex items-center gap-1">
                            <FileText className="h-3 w-3" />
                            Case Study
                          </div>
                        )}
                        {item.formats.includes("deck") && (
                          <div className="rounded-full bg-purple-100 px-2.5 py-0.5 text-xs font-medium text-purple-800 flex items-center gap-1">
                            <Presentation className="h-3 w-3" />
                            Deck
                          </div>
                        )}
                      </div>
                      <p className="mt-2 text-sm text-muted-foreground">Transformed {item.date}</p>
                    </CardContent>
                    <CardFooter>
                      <Button variant="outline" size="sm" className="w-full">
                        View outputs
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
