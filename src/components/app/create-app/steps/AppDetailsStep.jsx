import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

const AppDetails = () => {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Application Details</h3>

      <div>
        <Label>Application Name</Label>
        <Input placeholder="Customer Analytics Knowledge Graph" />
      </div>

      <div>
        <Label>Description</Label>
        <Textarea placeholder="Describe your application..." />
      </div>
    </div>
  )
}

export default AppDetails
