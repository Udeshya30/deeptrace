export default function HomePage({ onSelectTopic }) {
  return (
    <div className="page-container">
      <div className="row justify-content-center">
        <div className="col-12 col-md-10 col-lg-8">
          <div className="text-center mb-5">
            <h1 className="display-4 fw-bold text-dark mb-3">DeepTrace</h1>
            <p className="lead text-muted mb-4">
              Interactive algorithm visualization and learning platform
            </p>
          </div>

          <div className="row g-3">
            <div className="col-12 col-md-6 col-lg-4">
              <div className="card h-100" style={{ cursor: 'pointer' }} onClick={() => onSelectTopic('factorial')}>
                <div className="card-body text-center">
                  <h5 className="card-title">Recursion</h5>
                  <p className="card-text text-muted">
                    Learn about recursive functions through factorial calculation visualization
                  </p>
                  <div className="mt-3">
                    <div className="d-inline-block bg-light p-3 rounded">
                      <div className="text-muted small">Factorial Function</div>
                      <div className="fw-bold">n!</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-6 col-lg-4">
              <div className="card h-100" style={{ cursor: 'pointer' }} onClick={() => onSelectTopic('sorting')}>
                <div className="card-body text-center">
                  <h5 className="card-title">Sorting Algorithms</h5>
                  <p className="card-text text-muted">
                    Understand sorting algorithms through interactive bubble sort visualization
                  </p>
                  <div className="mt-3">
                    <div className="d-inline-block bg-light p-3 rounded">
                      <div className="text-muted small">Bubble Sort</div>
                      <div className="fw-bold">O(n²)</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-6 col-lg-4">
              <div className="card h-100" style={{ cursor: 'pointer' }} onClick={() => onSelectTopic('fibonacci')}>
                <div className="card-body text-center">
                  <h5 className="card-title">Fibonacci Sequence</h5>
                  <p className="card-text text-muted">
                    Explore recursive Fibonacci calculation and memoization techniques
                  </p>
                  <div className="mt-3">
                    <div className="d-inline-block bg-light p-3 rounded">
                      <div className="text-muted small">Fibonacci</div>
                      <div className="fw-bold">F(n) = F(n-1) + F(n-2)</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-6 col-lg-4">
              <div className="card h-100" style={{ cursor: 'pointer' }} onClick={() => onSelectTopic('binary-search')}>
                <div className="card-body text-center">
                  <h5 className="card-title">Binary Search</h5>
                  <p className="card-text text-muted">
                    Learn divide and conquer with binary search algorithm visualization
                  </p>
                  <div className="mt-3">
                    <div className="d-inline-block bg-light p-3 rounded">
                      <div className="text-muted small">Search Algorithm</div>
                      <div className="fw-bold">O(log n)</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-6 col-lg-4">
              <div className="card h-100" style={{ cursor: 'pointer' }} onClick={() => onSelectTopic('quick-sort')}>
                <div className="card-body text-center">
                  <h5 className="card-title">Quick Sort</h5>
                  <p className="card-text text-muted">
                    Master the quick sort algorithm with pivot selection and partitioning
                  </p>
                  <div className="mt-3">
                    <div className="d-inline-block bg-light p-3 rounded">
                      <div className="text-muted small">Divide & Conquer</div>
                      <div className="fw-bold">O(n log n)</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-6 col-lg-4">
              <div className="card h-100" style={{ cursor: 'pointer' }} onClick={() => onSelectTopic('merge-sort')}>
                <div className="card-body text-center">
                  <h5 className="card-title">Merge Sort</h5>
                  <p className="card-text text-muted">
                    Understand merge sort through recursive splitting and merging phases
                  </p>
                  <div className="mt-3">
                    <div className="d-inline-block bg-light p-3 rounded">
                      <div className="text-muted small">Divide & Conquer</div>
                      <div className="fw-bold">O(n log n)</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}