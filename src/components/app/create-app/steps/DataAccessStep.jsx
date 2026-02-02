import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { DATA_CATEGORIES } from "../constants"

const DataAccessStep = ({ appData, setAppData }) => {
  const toggleCategory = (cat) => {
    setAppData((p) => ({
      ...p,
      dataCategoryAccess: {
        ...p.dataCategoryAccess,
        [cat]: !p.dataCategoryAccess[cat],
      },
    }))
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Data Access</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {DATA_CATEGORIES.map((cat) => (
          <div key={cat} className="flex justify-between">
            <span>{cat}</span>
            <Switch
              checked={!!appData.dataCategoryAccess[cat]}
              onCheckedChange={() => toggleCategory(cat)}
            />
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

export default DataAccessStep
