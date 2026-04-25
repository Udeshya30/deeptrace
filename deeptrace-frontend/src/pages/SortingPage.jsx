import { useEffect, useState } from "react";
import { getBubbleSortSimulation } from "../api/simulationApi";
import { useSimulation } from "../hooks/useSimulation";

import Controls from "../components/Simulation/Controls";
import Timeline from "../components/Simulation/Timeline";
import ExplanationPanel from "../components/Explanation/ExplanationPanel";
import ArrayView from "../components/Visualizer/ArrayView";
import CodeDisplay from "../components/CodeDisplay";

export default function SortingPage({ onBack }) {
  const [steps, setSteps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getBubbleSortSimulation([5, 3, 2, 4, 1]);
        setSteps(data);
      } catch (error) {
        console.error("Error fetching bubble sort data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const {
    currentStep,
    setCurrentStep,
    isPlaying,
    setIsPlaying,
  } = useSimulation(steps);

  const step = steps[currentStep];

  if (loading) {
    return (
      <div className="page-container">
        <div className="row justify-content-center">
          <div className="col-12">
            <h2 className="text-center mb-4 fw-bold text-dark">
              Bubble Sort Visualization
            </h2>
            <div className="text-center">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="mt-2">Loading simulation data...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="row justify-content-center">
        <div className="col-12">
          <h2 className="text-center mb-4 fw-bold text-dark">
            Bubble Sort Visualization
          </h2>

          <div className="row g-3 mb-3">
            <div className="col-12 col-lg-6">
              <div className="card shadow-sm h-100">
                <div className="card-body">
                  <ArrayView
                    array={step?.array || []}
                    activeIndices={step?.indices || []}
                  />
                </div>
              </div>
            </div>

            <div className="col-12 col-lg-6">
              <div className="card shadow-sm h-100">
                <div className="card-body">
                  <h5 className="card-title">Explanation</h5>
                  <ExplanationPanel step={step} />
                </div>
              </div>
            </div>
          </div>

          <div className="row mb-3">
            <div className="col-12">
              <div className="card shadow-sm">
                <div className="card-body">
                  <Timeline currentStep={currentStep} totalSteps={steps.length} />
                </div>
              </div>
            </div>
          </div>

          <div className="row mb-3">
            <div className="col-12">
              <div className="card shadow-sm">
                <div className="card-body">
                  <Controls
                    currentStep={currentStep}
                    totalSteps={steps.length}
                    setCurrentStep={setCurrentStep}
                    isPlaying={isPlaying}
                    setIsPlaying={setIsPlaying}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-12">
              <div className="card shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">Python Code</h5>
                  <CodeDisplay algorithm="bubble-sort" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}