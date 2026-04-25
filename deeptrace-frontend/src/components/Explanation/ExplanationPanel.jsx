export default function ExplanationPanel({ step }) {
  if (!step) return null;

  return (
    <div>
      <p className="mb-3">{step.explanation}</p>

      <div className="mt-2">
        <p><strong>Function:</strong> {step.function}</p>
        <p><strong>Input:</strong> {JSON.stringify(step.args)}</p>

        {step.output !== null && (
          <p className="text-success fw-bold">
            <strong>Return Value:</strong> {step.output}
          </p>
        )}
      </div>
    </div>
  );
}