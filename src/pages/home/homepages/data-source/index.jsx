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
import { Badge } from "@/components/ui/badge"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import {
  Database,
  FileText,
  Globe,
  Server,
  Cloud,
  Plus,
  Settings,
  CheckCircle,
  AlertCircle,
} from "lucide-react"

const DataSourceSelector = () => {
  const [connectedSources] = useState([
    {
      id: "pg-prod",
      name: "Production PostgreSQL",
      type: "Database",
      status: "connected",
      icon: Database,
    },
    {
      id: "sf-crm",
      name: "Salesforce CRM",
      type: "CRM",
      status: "connected",
      icon: Cloud,
    },
    {
      id: "api-orders",
      name: "Orders API",
      type: "API",
      status: "error",
      icon: Globe,
    },
  ])

  const availableSources = [
    { id: "mongodb", name: "MongoDB", icon: Database, type: "Database", description: "NoSQL document database" },
    { id: "mysql", name: "MySQL", icon: Database, type: "Database", description: "Relational database" },
    { id: "oracle", name: "Oracle DB", icon: Database, type: "Database", description: "Enterprise database" },
    { id: "rest-api", name: "REST API", icon: Globe, type: "API", description: "RESTful web services" },
    { id: "graphql", name: "GraphQL", icon: Globe, type: "API", description: "GraphQL endpoints" },
    { id: "csv", name: "CSV Files", icon: FileText, type: "File", description: "Comma-separated values" },
    { id: "json", name: "JSON Files", icon: FileText, type: "File", description: "JSON data files" },
    { id: "xml", name: "XML Files", icon: FileText, type: "File", description: "XML documents" },
    { id: "kafka", name: "Apache Kafka", icon: Server, type: "Stream", description: "Event streaming platform" },
    { id: "s3", name: "Amazon S3", icon: Cloud, type: "Storage", description: "Object storage service" },
  ]

  const getStatusIcon = (status) => {
    switch (status) {
      case "connected":
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case "error":
        return <AlertCircle className="w-4 h-4 text-red-500" />
      default:
        return <AlertCircle className="w-4 h-4 text-yellow-500" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "connected":
        return "bg-green-100 text-green-800"
      case "error":
        return "bg-red-100 text-red-800"
      default:
        return "bg-yellow-100 text-yellow-800"
    }
  }

  return (
    /* ✅ SAME WIDTH & ALIGNMENT AS OTHER PAGES */
    <div className="w-[1250px] m-auto mt-10 space-y-6">
      
      {/* HEADER */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Data Sources</h2>
          <p className="text-gray-600">
            Manage your data source connections
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Add Source
        </Button>
      </div>

      {/* TABS */}
      <Tabs defaultValue="connected" className="space-y-6">
        <TabsList>
          <TabsTrigger value="connected">Connected Sources</TabsTrigger>
          <TabsTrigger value="available">Available Sources</TabsTrigger>
          <TabsTrigger value="configuration">Configuration</TabsTrigger>
        </TabsList>

        {/* CONNECTED */}
        <TabsContent value="connected">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {connectedSources.map((source) => {
              const Icon = source.icon
              return (
                <Card key={source.id}>
                  <CardHeader className="pb-3">
                    <div className="flex justify-between">
                      <div className="flex items-center space-x-3">
                        <Icon className="w-6 h-6 text-gray-600" />
                        <div>
                          <CardTitle className="text-base">
                            {source.name}
                          </CardTitle>
                          <Badge variant="secondary" className="text-xs">
                            {source.type}
                          </Badge>
                        </div>
                      </div>
                      {getStatusIcon(source.status)}
                    </div>
                  </CardHeader>
                  <CardContent className="flex justify-between items-center">
                    <Badge className={getStatusColor(source.status)}>
                      {source.status}
                    </Badge>
                    <Button variant="ghost" size="sm">
                      <Settings className="w-4 h-4" />
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        {/* AVAILABLE */}
        <TabsContent value="available">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {availableSources.map((source) => {
              const Icon = source.icon
              return (
                <Card
                  key={source.id}
                  className="hover:shadow-md transition-shadow cursor-pointer"
                >
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <Icon className="w-6 h-6 text-gray-600" />
                      <div>
                        <CardTitle className="text-base">
                          {source.name}
                        </CardTitle>
                        <Badge variant="secondary" className="text-xs">
                          {source.type}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="mb-4">
                      {source.description}
                    </CardDescription>
                    <Button size="sm" className="w-full">
                      Connect
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        {/* CONFIGURATION */}
        <TabsContent value="configuration">
          <Card>
            <CardHeader>
              <CardTitle>Source Configuration</CardTitle>
              <CardDescription>
                Configure connection settings for your data sources
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label>Connection Timeout (seconds)</Label>
                  <Input type="number" defaultValue="30" />
                </div>
                <div>
                  <Label>Retry Attempts</Label>
                  <Input type="number" defaultValue="3" />
                </div>
                <div>
                  <Label>Batch Size</Label>
                  <Input type="number" defaultValue="1000" />
                </div>
                <div>
                  <Label>Sync Interval (minutes)</Label>
                  <Input type="number" defaultValue="60" />
                </div>
              </div>
              <Button>Save Configuration</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default DataSourceSelector
