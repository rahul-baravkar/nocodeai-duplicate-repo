import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const SOURCES = ["PostgreSQL", "MongoDB", "REST API", "CSV"]

const DataSourcesStep = ({ appData, setAppData }) => {
  const toggleSource = (source) => {
    setAppData((p) => ({
      ...p,
      sources: p.sources.includes(source)
        ? p.sources.filter((s) => s !== source)
        : [...p.sources, source],
    }))
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Data Sources</CardTitle>
      </CardHeader>
      <CardContent className="flex gap-2 flex-wrap">
        {SOURCES.map((s) => (
          <Badge
            key={s}
            variant={appData.sources.includes(s) ? "default" : "outline"}
            className="cursor-pointer"
            onClick={() => toggleSource(s)}
          >
            {s}
          </Badge>
        ))}
      </CardContent>
    </Card>
  )
}

export default DataSourcesStep
