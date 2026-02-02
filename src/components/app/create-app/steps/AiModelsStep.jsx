import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectItem, SelectTrigger, SelectValue, SelectContent } from "@/components/ui/select"
import { Label } from "@/components/ui/label"

const AiModelsStep = ({ appData, setAppData }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Models</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label>Embedding Model</Label>
          <Select
            value={appData.embeddingModel}
            onValueChange={(v) =>
              setAppData((p) => ({ ...p, embeddingModel: v }))
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Select embedding model" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="text-embedding-3-large">
                text-embedding-3-large
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label>LLM Model</Label>
          <Select
            value={appData.llmModel}
            onValueChange={(v) =>
              setAppData((p) => ({ ...p, llmModel: v }))
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Select LLM model" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="gpt-4-turbo">GPT-4 Turbo</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  )
}

export default AiModelsStep
