from typing import List, Dict

def simulate_factorial(n: int) -> List[Dict]:
    steps = []
    stack = []
    step_id = 1

    def helper(x):
        nonlocal step_id

        # PUSH to stack
        stack.append(f"factorial({x})")

        # CALL step
        steps.append({
            "id": step_id,
            "type": "call",
            "function": "factorial",
            "args": {"n": x},
            "stack": stack.copy(),
            "output": None,
            "explanation": f"Calling factorial({x})"
        })
        step_id += 1

        # BASE CASE
        if x == 0:
            result = 1
        else:
            result = x * helper(x - 1)

        # POP from stack
        stack.pop()

        # RETURN step
        steps.append({
            "id": step_id,
            "type": "return",
            "function": "factorial",
            "args": {"n": x},
            "stack": stack.copy(),
            "output": result,
            "explanation": f"Returning {result} for factorial({x})"
        })
        step_id += 1

        return result

    helper(n)
    return steps

def simulate_fibonacci(n: int) -> List[Dict]:
    steps = []
    stack = []
    step_id = 1
    memo = {}

    def helper(x):
        nonlocal step_id

        # PUSH to stack
        stack.append(f"fibonacci({x})")

        # CALL step
        steps.append({
            "id": step_id,
            "type": "call",
            "function": "fibonacci",
            "args": {"n": x},
            "stack": stack.copy(),
            "output": None,
            "explanation": f"Calling fibonacci({x})"
        })
        step_id += 1

        # BASE CASES
        if x == 0:
            result = 0
        elif x == 1:
            result = 1
        else:
            result = helper(x - 1) + helper(x - 2)

        # POP from stack
        stack.pop()

        # RETURN step
        steps.append({
            "id": step_id,
            "type": "return",
            "function": "fibonacci",
            "args": {"n": x},
            "stack": stack.copy(),
            "output": result,
            "explanation": f"Returning {result} for fibonacci({x})"
        })
        step_id += 1

        return result

    helper(n)
    return steps