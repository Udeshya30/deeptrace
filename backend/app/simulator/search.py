from typing import List, Dict

def simulate_binary_search(arr: List[int], target: int) -> List[Dict]:
    steps = []
    step_id = 1
    left, right = 0, len(arr) - 1

    # Sort the array first (binary search requires sorted array)
    sorted_arr = sorted(arr)

    steps.append({
        "id": step_id,
        "type": "init",
        "array": sorted_arr.copy(),
        "indices": [],
        "left": left,
        "right": right,
        "mid": None,
        "target": target,
        "explanation": f"Starting binary search for {target} in sorted array"
    })
    step_id += 1

    while left <= right:
        mid = (left + right) // 2

        steps.append({
            "id": step_id,
            "type": "calculate_mid",
            "array": sorted_arr.copy(),
            "indices": [mid],
            "left": left,
            "right": right,
            "mid": mid,
            "target": target,
            "explanation": f"Calculated mid index: {mid}, value: {sorted_arr[mid]}"
        })
        step_id += 1

        if sorted_arr[mid] == target:
            steps.append({
                "id": step_id,
                "type": "found",
                "array": sorted_arr.copy(),
                "indices": [mid],
                "left": left,
                "right": right,
                "mid": mid,
                "target": target,
                "explanation": f"Found {target} at index {mid}"
            })
            return steps

        elif sorted_arr[mid] < target:
            steps.append({
                "id": step_id,
                "type": "search_right",
                "array": sorted_arr.copy(),
                "indices": [mid],
                "left": left,
                "right": right,
                "mid": mid,
                "target": target,
                "explanation": f"{sorted_arr[mid]} < {target}, searching right half"
            })
            step_id += 1
            left = mid + 1

        else:
            steps.append({
                "id": step_id,
                "type": "search_left",
                "array": sorted_arr.copy(),
                "indices": [mid],
                "left": left,
                "right": right,
                "mid": mid,
                "target": target,
                "explanation": f"{sorted_arr[mid]} > {target}, searching left half"
            })
            step_id += 1
            right = mid - 1

    steps.append({
        "id": step_id,
        "type": "not_found",
        "array": sorted_arr.copy(),
        "indices": [],
        "left": left,
        "right": right,
        "mid": None,
        "target": target,
        "explanation": f"{target} not found in the array"
    })

    return steps