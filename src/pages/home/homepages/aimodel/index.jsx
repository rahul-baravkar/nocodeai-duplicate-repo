import { useState } from "react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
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
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import {
  Brain,
  FileText,
  ImageIcon,
  Database,
  Zap,
  Star,
  Clock,
  DollarSign,
  CheckCircle,
  AlertCircle,
  Settings,
} from "lucide-react"

const AiModel = () => {
  const [configuredModels, setConfiguredModels] = useState([])

  const models = [
    {
      id: "gpt-4-turbo",
      name: "GPT-4 Turbo",
      provider: "OpenAI",
      type: "LLM",
      description: "State-of-the-art language model for complex extraction",
      useCase: ["NER", "Relationship Extraction", "Document Analysis"],
      pricing: "$0.01 / 1K tokens",
      speed: "medium",
      accuracy: "high",
      icon: Brain,
      popular: true,
      recommended: true,
    },
    {
      id: "claude-3-5-sonnet",
      name: "Claude 3.5 Sonnet",
      provider: "Anthropic",
      type: "LLM",
      description: "Advanced reasoning for document analysis",
      useCase: ["Document Processing", "Reasoning"],
      pricing: "$0.015 / 1K tokens",
      speed: "medium",
      accuracy: "high",
      icon: Brain,
      popular: true,
    },
    {
      id: "gemini-pro",
      name: "Gemini Pro",
      provider: "Google",
      type: "LLM",
      description: "Fast multimodal extraction model",
      useCase: ["Text", "Images", "Code"],
      pricing: "$0.0005 / 1K tokens",
      speed: "fast",
      accuracy: "high",
      icon: Brain,
      recommended: true,
    },
    {
      id: "spacy-lg",
      name: "spaCy Large",
      provider: "spaCy",
      type: "NLP",
      description: "Industrial-strength NLP pipeline",
      useCase: ["NER", "Parsing"],
      pricing: "Free",
      speed: "fast",
      accuracy: "high",
      icon: FileText,
    },
    {
      id: "gpt-4-vision",
      name: "GPT-4 Vision",
      provider: "OpenAI",
      type: "Vision",
      description: "Extract data from images and PDFs",
      useCase: ["OCR", "Charts", "Documents"],
      pricing: "$0.01 / 1K tokens",
      speed: "medium",
      accuracy: "high",
      icon: ImageIcon,
    },
    {
      id: "text-embedding-3-large",
      name: "OpenAI Embeddings",
      provider: "OpenAI",
      type: "Embedding",
      description: "High-quality semantic embeddings",
      useCase: ["Semantic Search", "Clustering"],
      pricing: "$0.00013 / 1K tokens",
      speed: "fast",
      accuracy: "high",
      icon: Database,
    },
  ]

  const toggleModel = (id) => {
    setConfiguredModels((prev) =>
      prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]
    )
  }

  const speedColor = (speed) =>
    speed === "fast"
      ? "bg-green-100 text-green-800"
      : speed === "medium"
      ? "bg-yellow-100 text-yellow-800"
      : "bg-red-100 text-red-800"

  const accuracyColor = (accuracy) =>
    accuracy === "high"
      ? "bg-green-100 text-green-800"
      : accuracy === "medium"
      ? "bg-yellow-100 text-yellow-800"
      : "bg-red-100 text-red-800"

  return (
    /* ✅ SAME WIDTH AS ALL OTHER PAGES */
    <div className="w-[1250px] m-auto mt-10 space-y-6 mb-10">
      {/* HEADER */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">AI Models</h2>
          <p className="text-gray-600">
            Select and configure AI models for data extraction
          </p>
        </div>
        <Button className="gap-2">
          <Settings className="w-4 h-4" />
          Configure Pipeline
        </Button>
      </div>

      <Tabs defaultValue="recommended" className="space-y-6">
        <TabsList>
          <TabsTrigger value="recommended">Recommended</TabsTrigger>
          <TabsTrigger value="all">All Models</TabsTrigger>
          <TabsTrigger value="configuration">Configuration</TabsTrigger>
        </TabsList>

        {/* RECOMMENDED */}
        <TabsContent value="recommended">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {models
              .filter((m) => m.recommended)
              .map((model) => {
                const Icon = model.icon
                const active = configuredModels.includes(model.id)

                return (
                  <Card
                    key={model.id}
                    className={active ? "ring-2 ring-blue-500" : ""}
                  >
                    <CardHeader>
                      <div className="flex justify-between">
                        <div className="flex items-center gap-3">
                          <Icon className="w-8 h-8 text-blue-600" />
                          <div>
                            <CardTitle className="text-base">
                              {model.name}
                            </CardTitle>
                            <p className="text-sm text-gray-500">
                              {model.provider}
                            </p>
                          </div>
                        </div>
                        <Star className="w-5 h-5 text-yellow-500" />
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <p className="text-sm text-gray-600">
                        {model.description}
                      </p>

                      <div className="flex justify-between">
                        <Badge className={speedColor(model.speed)}>
                          {model.speed}
                        </Badge>
                        <Badge className={accuracyColor(model.accuracy)}>
                          {model.accuracy}
                        </Badge>
                      </div>

                      <p className="text-sm flex items-center gap-1">
                        <DollarSign className="w-3 h-3" />
                        {model.pricing}
                      </p>

                      <Button
                        size="sm"
                        className="w-full"
                        variant={active ? "secondary" : "default"}
                        onClick={() => toggleModel(model.id)}
                      >
                        {active ? "Configured" : "Configure"}
                      </Button>
                    </CardContent>
                  </Card>
                )
              })}
          </div>
        </TabsContent>

        {/* ALL MODELS */}
        <TabsContent value="all">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {models.map((model) => {
              const Icon = model.icon
              const active = configuredModels.includes(model.id)

              return (
                <Card key={model.id}>
                  <CardHeader className="pb-2">
                    <div className="flex items-center gap-3">
                      <Icon className="w-6 h-6" />
                      <div>
                        <CardTitle className="text-sm">
                          {model.name}
                        </CardTitle>
                        <p className="text-xs text-gray-500">
                          {model.provider}
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <p className="text-xs text-gray-600 line-clamp-2">
                      {model.description}
                    </p>
                    <Button
                      size="sm"
                      className="w-full"
                      variant={active ? "secondary" : "default"}
                      onClick={() => toggleModel(model.id)}
                    >
                      {active ? "Configured" : "Configure"}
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
              <CardTitle>Pipeline Configuration</CardTitle>
              <CardDescription>
                Configure extraction pipeline parameters
              </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <Label>Primary Model</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select model" />
                  </SelectTrigger>
                  <SelectContent>
                    {models.map((m) => (
                      <SelectItem key={m.id} value={m.id}>
                        {m.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Label>Batch Size</Label>
                <Input type="number" defaultValue="100" />

                <Label>Temperature</Label>
                <Input type="number" step="0.1" defaultValue="0.1" />

                <div className="flex items-center gap-2">
                  <Switch />
                  <Label>Enable Parallel Processing</Label>
                </div>
              </div>

              <div className="space-y-3">
                <Label>System Prompt</Label>
                <Textarea rows={5} defaultValue="Extract entities and relationships for knowledge graph construction." />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* CONFIGURED MODELS */}
      <Card>
        <CardHeader>
          <CardTitle>Configured Models</CardTitle>
        </CardHeader>
        <CardContent>
          {configuredModels.length === 0 ? (
            <div className="text-center text-gray-500 py-6">
              <AlertCircle className="w-10 h-10 mx-auto mb-2" />
              No models configured yet
            </div>
          ) : (
            <div className="space-y-2">
              {configuredModels.map((id) => {
                const model = models.find((m) => m.id === id)
                if (!model) return null
                const Icon = model.icon
                return (
                  <div key={id} className="flex justify-between items-center border p-3 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Icon className="w-5 h-5" />
                      <span>{model.name}</span>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => toggleModel(id)}>
                      Remove
                    </Button>
                  </div>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export default AiModel
