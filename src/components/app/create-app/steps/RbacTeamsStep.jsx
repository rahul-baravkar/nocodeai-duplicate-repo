import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { TEAMS } from "../constants"

const RbacTeamsStep = ({ appData, setAppData }) => {
  const toggleTeam = (team) => {
    setAppData((p) => ({
      ...p,
      teamAccess: {
        ...p.teamAccess,
        [team]: !p.teamAccess[team],
      },
    }))
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>RBAC & Teams</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {TEAMS.map((team) => (
          <div key={team} className="flex justify-between">
            <span>{team}</span>
            <Switch
              checked={!!appData.teamAccess[team]}
              onCheckedChange={() => toggleTeam(team)}
            />
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

export default RbacTeamsStep
