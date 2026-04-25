export default function Timeline({ currentStep, totalSteps }) {
  if (!totalSteps) return null;

  const progress = ((currentStep + 1) / totalSteps) * 100;

  return (
    <div className="mt-4">
      <div className="d-flex justify-content-between mb-1">
        <span>Step {currentStep + 1}</span>
        <span>{totalSteps}</span>
      </div>

      <div className="progress">
        <div
          className="progress-bar bg-success"
          role="progressbar"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}