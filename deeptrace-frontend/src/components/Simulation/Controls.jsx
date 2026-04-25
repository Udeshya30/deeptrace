export default function Controls({
  currentStep,
  totalSteps,
  setCurrentStep,
  isPlaying,
  setIsPlaying,
}) {
  return (
    <div className="d-flex gap-2 mt-4 justify-content-center flex-wrap">
      <button
        className="btn btn-outline-secondary"
        onClick={() => setCurrentStep((prev) => Math.max(prev - 1, 0))}
      >
        ⬅ Prev
      </button>

      <button
        className={`btn ${isPlaying ? "btn-warning" : "btn-primary"}`}
        onClick={() => setIsPlaying(!isPlaying)}
      >
        {isPlaying ? "⏸ Pause" : "▶ Play"}
      </button>

      <button
        className="btn btn-outline-secondary"
        onClick={() =>
          setCurrentStep((prev) => Math.min(prev + 1, totalSteps - 1))
        }
      >
        Next ➡
      </button>

      <button
        className="btn btn-danger"
        onClick={() => {
          setCurrentStep(0);
          setIsPlaying(false);
        }}
      >
        Reset
      </button>
    </div>
  );
}