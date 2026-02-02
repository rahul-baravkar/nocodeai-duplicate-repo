import { useState } from "react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Plus,
  Code,
  Palette,
  Settings,
  Eye,
  Download,
  Share,
  GitBranch,
  Layers,
  Zap,
  BarChart3,
  Search,
  Filter,
} from "lucide-react"

const AppBuilder = () => {
  const [selectedApp, setSelectedApp] = useState("app-002")

  const [applications] = useState([
    {
      id: "dashboard-001",
      name: "Customer Analytics Dashboard",
      type: "Dashboard",
      status: "deployed",
      baseApp: "app-001",
      description: "Interactive dashboard for customer insights",
      components: ["charts", "filters", "tables"],
    },
    {
      id: "search-001",
      name: "Product Search Interface",
      type: "Search",
      status: "development",
      baseApp: "app-002",
      description: "Graph-powered product search and recommendations",
      components: ["search", "recommendations", "filters"],
    },
    {
      id: "api-001",
      name: "Knowledge Graph API",
      type: "API",
      status: "deployed",
      baseApp: "app-003",
      description: "RESTful API for graph queries",
      components: ["endpoints", "authentication", "documentation"],
    },
  ])

  const componentTemplates = [
    { id: "chart", name: "Chart Component", icon: BarChart3, description: "Visualize graph data with charts" },
    { id: "search", name: "Search Component", icon: Search, description: "Search through graph nodes and relationships" },
    { id: "filter", name: "Filter Component", icon: Filter, description: "Filter and refine graph data" },
    { id: "table", name: "Table Component", icon: Layers, description: "Display graph data in tabular format" },
    { id: "graph-viz", name: "Graph Visualization", icon: GitBranch, description: "Interactive graph visualization" },
    { id: "analytics", name: "Analytics Widget", icon: BarChart3, description: "Pre-built analytics components" },
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case "deployed":
        return "bg-green-100 text-green-800"
      case "development":
        return "bg-blue-100 text-blue-800"
      case "testing":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6 w-[1250px] m-auto mt-10 mb-10" >
      {/* HEADER */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Application Builder</h2>
          <p className="text-gray-600">
            Build applications on top of your knowledge graphs
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          New Application
        </Button>
      </div>

      {/* TABS */}
      <Tabs defaultValue="applications" className="space-y-6">
        <TabsList>
          <TabsTrigger value="applications">Applications</TabsTrigger>
          <TabsTrigger value="builder">Visual Builder</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
          <TabsTrigger value="deployment">Deployment</TabsTrigger>
        </TabsList>

        {/* APPLICATIONS */}
        <TabsContent value="applications">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {applications.map((app) => (
              <Card key={app.id}>
                <CardHeader>
                  <div className="flex justify-between">
                    <div>
                      <CardTitle className="text-base">{app.name}</CardTitle>
                      <CardDescription>{app.description}</CardDescription>
                    </div>
                    <Badge className={getStatusColor(app.status)}>
                      {app.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span>Type</span>
                    <Badge variant="secondary">{app.type}</Badge>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Base App</span>
                    <span>{app.baseApp}</span>
                  </div>
                  <div className="flex space-x-2 pt-2">
                    <Button size="sm" variant="outline" className="flex-1">
                      <Eye className="w-3 h-3 mr-1" />
                      Preview
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1">
                      <Code className="w-3 h-3 mr-1" />
                      Edit
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* BUILDER */}
        <TabsContent value="builder">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle className="text-base">Component Library</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {componentTemplates.map((c) => {
                  const Icon = c.icon
                  return (
                    <div key={c.id} className="p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                      <div className="flex space-x-2">
                        <Icon className="w-4 h-4" />
                        <div>
                          <p className="text-sm font-medium">{c.name}</p>
                          <p className="text-xs text-gray-500">{c.description}</p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </CardContent>
            </Card>

            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="text-base">Design Canvas</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="border-2 border-dashed h-96 flex items-center justify-center text-gray-500">
                  <Palette className="w-10 h-10" />
                </div>
              </CardContent>
            </Card>

            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle className="text-base">Properties</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Label>Title</Label>
                <Input />
                <Label>Graph Query</Label>
                <Textarea rows={3} />
                <Button size="sm">Apply Changes</Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* TEMPLATES */}
        <TabsContent value="templates">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {["Dashboard", "Search", "API", "Visualization", "Explorer", "Admin"].map((t) => (
              <Card key={t} className="cursor-pointer hover:shadow-md">
                <CardHeader>
                  <CardTitle className="text-base">{t}</CardTitle>
                </CardHeader>
                <CardContent className="flex justify-between">
                  <Badge variant="secondary">{t}</Badge>
                  <Button size="sm">Use Template</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* DEPLOYMENT */}
        <TabsContent value="deployment">
          <Card>
            <CardHeader>
              <CardTitle>Deployment Configuration</CardTitle>
              <CardDescription>Configure deployment settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Select value={selectedApp} onValueChange={setSelectedApp}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {applications.map((app) => (
                    <SelectItem key={app.id} value={app.id}>
                      {app.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <div className="flex gap-2">
                <Button>
                  <Zap className="w-4 h-4 mr-1" />
                  Deploy
                </Button>
                <Button variant="outline">
                  <Download className="w-4 h-4 mr-1" />
                  Export
                </Button>
                <Button variant="outline">
                  <Share className="w-4 h-4 mr-1" />
                  Share
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default AppBuilder
