const StepHeader = ({ steps, currentStep }) => {
  return (
    <div className="flex items-center justify-between">
      {steps.map((step, index) => (
        <div key={step.id} className="flex items-center flex-1">
          <div className="flex items-center gap-3">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center border
                ${currentStep >= step.id
                  ? "bg-blue-600 text-white border-blue-600"
                  : "border-gray-300 text-gray-400"
                }`}
            >
              {step.id}
            </div>

            <div>
              <p className="text-sm font-medium">{step.title}</p>
              <p className="text-xs text-gray-400">{step.description}</p>
            </div>
          </div>

          {index !== steps.length - 1 && (
            <div className="flex-1 h-[1px] bg-gray-300 mx-4" />
          )}
        </div>
      ))}
    </div>
  )
}

export default StepHeader
