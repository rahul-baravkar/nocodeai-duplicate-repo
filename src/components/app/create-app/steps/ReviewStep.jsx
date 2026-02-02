import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"

const ReviewStep = ({ appData }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Review</CardTitle>
      </CardHeader>
      <CardContent className="text-sm space-y-2">
        <p><b>Name:</b> {appData.name}</p>
        <p><b>Description:</b> {appData.description}</p>
        <p><b>Sources:</b> {appData.sources.join(", ")}</p>
        <p><b>Destination:</b> {appData.destination}</p>
      </CardContent>
    </Card>
  )
}

export default ReviewStep
