from typing import List, Dict

def simulate_bubble_sort(arr: List[int]) -> List[Dict]:
    steps = []
    step_id = 1
    n = len(arr)
    a = arr.copy()

    for i in range(n):
        for j in range(0, n - i - 1):

            # COMPARE step
            steps.append({
                "id": step_id,
                "type": "compare",
                "array": a.copy(),
                "indices": [j, j + 1],
                "explanation": f"Comparing {a[j]} and {a[j+1]}"
            })
            step_id += 1

            if a[j] > a[j + 1]:
                # SWAP
                a[j], a[j + 1] = a[j + 1], a[j]

                steps.append({
                    "id": step_id,
                    "type": "swap",
                    "array": a.copy(),
                    "indices": [j, j + 1],
                    "explanation": f"Swapped {a[j+1]} and {a[j]}"
                })
                step_id += 1
            else:
                # NO SWAP
                steps.append({
                    "id": step_id,
                    "type": "no-swap",
                    "array": a.copy(),
                    "indices": [j, j + 1],
                    "explanation": f"No swap needed"
                })
                step_id += 1

    # FINAL SORTED STEP
    steps.append({
        "id": step_id,
        "type": "sorted",
        "array": a.copy(),
        "indices": [],
        "explanation": "Array is fully sorted"
    })

    return steps

def simulate_quick_sort(arr: List[int]) -> List[Dict]:
    steps = []
    step_id = 1

    def partition(array, low, high):
        nonlocal step_id
        pivot = array[high]
        i = low - 1

        steps.append({
            "id": step_id,
            "type": "pivot_select",
            "array": array.copy(),
            "indices": [high],
            "pivot": pivot,
            "low": low,
            "high": high,
            "explanation": f"Selected pivot: {pivot} at index {high}"
        })
        step_id += 1

        for j in range(low, high):
            steps.append({
                "id": step_id,
                "type": "compare",
                "array": array.copy(),
                "indices": [j, high],
                "pivot": pivot,
                "explanation": f"Comparing {array[j]} with pivot {pivot}"
            })
            step_id += 1

            if array[j] <= pivot:
                i += 1
                if i != j:
                    array[i], array[j] = array[j], array[i]
                    steps.append({
                        "id": step_id,
                        "type": "swap",
                        "array": array.copy(),
                        "indices": [i, j],
                        "pivot": pivot,
                        "explanation": f"Swapped {array[i]} and {array[j]}"
                    })
                    step_id += 1

        array[i + 1], array[high] = array[high], array[i + 1]
        steps.append({
            "id": step_id,
            "type": "pivot_place",
            "array": array.copy(),
            "indices": [i + 1],
            "pivot": pivot,
            "explanation": f"Placed pivot {pivot} at correct position {i + 1}"
        })
        step_id += 1

        return i + 1

    def quick_sort(array, low, high):
        if low < high:
            pi = partition(array, low, high)

            quick_sort(array, low, pi - 1)
            quick_sort(array, pi + 1, high)

    a = arr.copy()
    quick_sort(a, 0, len(a) - 1)

    steps.append({
        "id": step_id,
        "type": "sorted",
        "array": a.copy(),
        "indices": [],
        "explanation": "Array is now sorted using Quick Sort"
    })

    return steps

def simulate_merge_sort(arr: List[int]) -> List[Dict]:
    steps = []
    step_id = 1

    def merge(array, left, mid, right):
        nonlocal step_id
        n1 = mid - left + 1
        n2 = right - mid

        L = array[left:left + n1]
        R = array[mid + 1:mid + 1 + n2]

        i = j = 0
        k = left

        steps.append({
            "id": step_id,
            "type": "merge_start",
            "array": array.copy(),
            "indices": list(range(left, right + 1)),
            "left_array": L.copy(),
            "right_array": R.copy(),
            "explanation": f"Merging subarrays: {L} and {R}"
        })
        step_id += 1

        while i < n1 and j < n2:
            if L[i] <= R[j]:
                array[k] = L[i]
                steps.append({
                    "id": step_id,
                    "type": "merge_take_left",
                    "array": array.copy(),
                    "indices": [k],
                    "value": L[i],
                    "explanation": f"Taking {L[i]} from left array"
                })
                step_id += 1
                i += 1
            else:
                array[k] = R[j]
                steps.append({
                    "id": step_id,
                    "type": "merge_take_right",
                    "array": array.copy(),
                    "indices": [k],
                    "value": R[j],
                    "explanation": f"Taking {R[j]} from right array"
                })
                step_id += 1
                j += 1
            k += 1

        while i < n1:
            array[k] = L[i]
            steps.append({
                "id": step_id,
                "type": "merge_remaining_left",
                "array": array.copy(),
                "indices": [k],
                "value": L[i],
                "explanation": f"Adding remaining {L[i]} from left array"
            })
            step_id += 1
            i += 1
            k += 1

        while j < n2:
            array[k] = R[j]
            steps.append({
                "id": step_id,
                "type": "merge_remaining_right",
                "array": array.copy(),
                "indices": [k],
                "value": R[j],
                "explanation": f"Adding remaining {R[j]} from right array"
            })
            step_id += 1
            j += 1
            k += 1

    def merge_sort(array, left, right):
        nonlocal step_id
        if left < right:
            mid = left + (right - left) // 2

            steps.append({
                "id": step_id,
                "type": "split",
                "array": array.copy(),
                "indices": list(range(left, right + 1)),
                "mid": mid,
                "explanation": f"Splitting array from {left} to {right} at mid {mid}"
            })
            step_id += 1

            merge_sort(array, left, mid)
            merge_sort(array, mid + 1, right)
            merge(array, left, mid, right)

    a = arr.copy()
    merge_sort(a, 0, len(a) - 1)

    steps.append({
        "id": step_id,
        "type": "sorted",
        "array": a.copy(),
        "indices": [],
        "explanation": "Array is now sorted using Merge Sort"
    })

    return steps