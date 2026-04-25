export default function ComingSoonPage({ topic, onBack }) {
  const getTopicInfo = (topic) => {
    const topics = {
      'fibonacci': {
        title: 'Fibonacci Sequence',
        description: 'Recursive calculation of Fibonacci numbers with memoization',
        complexity: 'O(2^n) / O(n) with memoization'
      },
      'binary-search': {
        title: 'Binary Search',
        description: 'Efficient search algorithm using divide and conquer',
        complexity: 'O(log n)'
      },
      'quick-sort': {
        title: 'Quick Sort',
        description: 'Fast sorting algorithm using pivot and partitioning',
        complexity: 'O(n log n) average'
      },
      'merge-sort': {
        title: 'Merge Sort',
        description: 'Stable sorting using divide and conquer approach',
        complexity: 'O(n log n)'
      }
    };
    return topics[topic] || { title: 'Coming Soon', description: 'This topic is under development', complexity: '' };
  };

  const info = getTopicInfo(topic);

  return (
    <div className="page-container">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6">
          <div className="text-center mb-5">
            <h2 className="display-4 fw-bold text-dark mb-3">{info.title}</h2>
            <p className="lead text-muted mb-4">{info.description}</p>
            {info.complexity && (
              <div className="d-inline-block bg-light p-3 rounded">
                <div className="text-muted small">Time Complexity</div>
                <div className="fw-bold">{info.complexity}</div>
              </div>
            )}
          </div>

          <div className="card shadow-sm">
            <div className="card-body text-center">
              <h5 className="card-title mb-3">Coming Soon</h5>
              <p className="card-text text-muted">
                This visualization is currently under development. Check back soon for interactive learning content!
              </p>
              <div className="mt-4">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
              <div className="mt-4">
                <button className="btn btn-outline-secondary" onClick={onBack}>
                  Back to Home
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}