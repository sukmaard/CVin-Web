export default function ProgressBar({ currentStep, totalSteps, steps }) {
  return (
    <div className="w-full mb-8">
      {/* Progress Steps */}
      <div className="flex items-center justify-between mb-2">
        {steps.map((step, index) => (
          <div key={index} className="flex flex-col items-center flex-1">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm
              ${index <= currentStep 
                ? 'bg-primary text-white' 
                : 'bg-gray-300 text-gray-600'
              }`}
            >
              {index + 1}
            </div>
            <span className={`text-xs mt-2 text-center hidden sm:block
              ${index <= currentStep ? 'text-primary font-medium' : 'text-gray-500'}`}
            >
              {step}
            </span>
          </div>
        ))}
      </div>
      
      {/* Progress Bar */}
      <div className="relative">
        <div className="h-2 bg-gray-200 rounded-full">
          <div 
            className="h-2 bg-primary rounded-full transition-all duration-300"
            style={{ width: `${(currentStep / (totalSteps - 1)) * 100}%` }}
          />
        </div>
      </div>
      
      {/* Mobile Step Name */}
      <div className="text-center mt-3 sm:hidden">
        <span className="text-sm font-medium text-primary">
          {steps[currentStep]}
        </span>
      </div>
    </div>
  );
}
