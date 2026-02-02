import { Button } from "@/components/ui/button"

const WizardFooter = ({ currentStep, totalSteps, onNext, onPrev }) => {
  return (
    <div className="flex justify-between items-center border-t pt-4">
      <Button
        variant="outline"
        disabled={currentStep === 1}
        onClick={onPrev}
      >
        Previous
      </Button>

      <Button onClick={onNext}>
        {currentStep < totalSteps ? "Next" : "Create App"}
      </Button>
    </div>
  )
}

export default WizardFooter
