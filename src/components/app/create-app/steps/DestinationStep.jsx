import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Select, SelectItem, SelectTrigger, SelectValue, SelectContent } from "@/components/ui/select"

const DestinationStep = ({ appData, setAppData }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Destination</CardTitle>
      </CardHeader>
      <CardContent>
        <Select
          value={appData.destination}
          onValueChange={(v) =>
            setAppData((p) => ({ ...p, destination: v }))
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="Select destination" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="neo4j">Neo4j</SelectItem>
            <SelectItem value="deeplake">DeepLake</SelectItem>
          </SelectContent>
        </Select>
      </CardContent>
    </Card>
  )
}

export default DestinationStep
