import { Dialog, DialogContent } from "@/components/ui/dialog"
import StepHeader from "./StepHeader"
import WizardFooter from "./WizardFooter"

import AppDetails from "./steps/AppDetails"
import AiModels from "./steps/AiModels"
import DataSources from "./steps/DataSources"
import Destination from "./steps/Destination"
import RbacTeams from "./steps/RbacTeams"
import DataAccess from "./steps/DataAccess"
import Review from "./steps/Review"

const STEPS = [
  { id: 1, title: "App Details", description: "Basic information" },
  { id: 2, title: "AI Models", description: "Select AI models" },
  { id: 3, title: "Data Sources", description: "Select data sources" },
  { id: 4, title: "Destination", description: "Configure destination" },
  { id: 5, title: "RBAC & Teams", description: "Access control" },
  { id: 6, title: "Data Access", description: "Category access" },
  { id: 7, title: "Review", description: "Confirm settings" },
]

const AppCreationWizard = ({ open, onClose }) => {
  const [currentStep, setCurrentStep] = useState(1)

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent
        className="w-[900px] max-w-[95vw] p-0 rounded-xl overflow-hidden"
      >
        <div className="p-6 space-y-6 max-h-[85vh] overflow-y-auto">
          {/* Header */}
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">
              Create New Knowledge Graph Application
            </h2>
            <button onClick={onClose}>✕</button>
          </div>

          {/* Steps */}
          <StepHeader steps={STEPS} currentStep={currentStep} />

          {/* Content */}
          <div className="border rounded-lg p-6 bg-white">
            {currentStep === 1 && <AppDetails />}
            {currentStep === 2 && <AiModels />}
            {currentStep === 3 && <DataSources />}
            {currentStep === 4 && <Destination />}
            {currentStep === 5 && <RbacTeams />}
            {currentStep === 6 && <DataAccess />}
            {currentStep === 7 && <Review />}
          </div>

          {/* Footer */}
          <WizardFooter
            currentStep={currentStep}
            totalSteps={STEPS.length}
            onNext={() => setCurrentStep(s => s + 1)}
            onPrev={() => setCurrentStep(s => s - 1)}
          />
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default AppCreationWizard
