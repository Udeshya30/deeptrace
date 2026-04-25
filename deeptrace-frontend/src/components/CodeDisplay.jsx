export default function CodeDisplay({ algorithm }) {
  const getCode = (algorithm) => {
    const codes = {
      factorial: `def factorial(n):
    if n == 0:
        return 1
    return n * factorial(n - 1)

# Example: factorial(4)
# Returns: 24`,

      fibonacci: `def fibonacci(n):
    if n == 0:
        return 0
    elif n == 1:
        return 1
    return fibonacci(n-1) + fibonacci(n-2)

# Example: fibonacci(6)
# Returns: 8`,

      'bubble-sort': `def bubble_sort(arr):
    n = len(arr)
    for i in range(n):
        for j in range(0, n-i-1):
            if arr[j] > arr[j+1]:
                arr[j], arr[j+1] = arr[j+1], arr[j]
    return arr

# Example: bubble_sort([5,3,2,4,1])
# Returns: [1,2,3,4,5]`,

      'quick-sort': `def quick_sort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quick_sort(left) + middle + quick_sort(right)

# Example: quick_sort([5,3,2,4,1])
# Returns: [1,2,3,4,5]`,

      'merge-sort': `def merge_sort(arr):
    if len(arr) <= 1:
        return arr

    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])

    return merge(left, right)

def merge(left, right):
    result = []
    i = j = 0

    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1

    result.extend(left[i:])
    result.extend(right[j:])
    return result

# Example: merge_sort([5,3,2,4,1])
# Returns: [1,2,3,4,5]`,

      'binary-search': `def binary_search(arr, target):
    left, right = 0, len(arr) - 1

    while left <= right:
        mid = (left + right) // 2

        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1

    return -1  # Not found

# Note: Array must be sorted
# Example: binary_search([1,2,3,4,5], 3)
# Returns: 2`
    };

    return codes[algorithm] || 'Code not available';
  };

  return (
    <div className="code-display">
      <h6 className="mb-2">Python Implementation</h6>
      <pre className="bg-light p-3 rounded border">
        <code>{getCode(algorithm)}</code>
      </pre>
    </div>
  );
}