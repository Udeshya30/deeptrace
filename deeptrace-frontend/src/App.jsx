import { useState } from "react";
import HomePage from "./pages/HomePage";
import FactorialPage from "./pages/FactorialPage";
import FibonacciPage from "./pages/FibonacciPage";
import SortingPage from "./pages/SortingPage";
import BinarySearchPage from "./pages/BinarySearchPage";
import QuickSortPage from "./pages/QuickSortPage";
import MergeSortPage from "./pages/MergeSortPage";

function App() {
  const [currentPage, setCurrentPage] = useState("home");

  const handleSelectTopic = (topic) => {
    setCurrentPage(topic);
  };

  const handleBackToHome = () => {
    setCurrentPage("home");
  };

  const renderPage = () => {
    switch (currentPage) {
      case "factorial":
        return <FactorialPage onBack={handleBackToHome} />;
      case "fibonacci":
        return <FibonacciPage onBack={handleBackToHome} />;
      case "sorting":
        return <SortingPage onBack={handleBackToHome} />;
      case "binary-search":
        return <BinarySearchPage onBack={handleBackToHome} />;
      case "quick-sort":
        return <QuickSortPage onBack={handleBackToHome} />;
      case "merge-sort":
        return <MergeSortPage onBack={handleBackToHome} />;
      default:
        return <HomePage onSelectTopic={handleSelectTopic} />;
    }
  };

  return (
    <div className="app-container">
      {currentPage !== "home" && (
        <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
          <div className="container-fluid">
            <span className="navbar-brand mb-0 h1 fw-bold">DeepTrace</span>
            <button
              className="btn btn-outline-secondary"
              onClick={handleBackToHome}
            >
              Back to Home
            </button>
          </div>
        </nav>
      )}

      <main>
        {renderPage()}
      </main>
    </div>
  );
}

export default App;