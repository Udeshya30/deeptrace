from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.simulator.recursion import simulate_factorial, simulate_fibonacci
from app.simulator.sorting import simulate_bubble_sort, simulate_quick_sort, simulate_merge_sort
from app.simulator.search import simulate_binary_search

app = FastAPI(title="DeepTrace API")

# ✅ CORS FIX
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # allow frontend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"message": "DeepTrace API running"}

@app.get("/simulate/factorial")
def simulate_factorial_api(n: int = 4):
    return {"steps": simulate_factorial(n)}

@app.get("/simulate/fibonacci")
def simulate_fibonacci_api(n: int = 6):
    return {"steps": simulate_fibonacci(n)}

@app.get("/simulate/bubble-sort")
def simulate_bubble_sort_api(arr: str = "5,3,2,4"):
    numbers = list(map(int, arr.split(",")))
    return {"steps": simulate_bubble_sort(numbers)}

@app.get("/simulate/quick-sort")
def simulate_quick_sort_api(arr: str = "5,3,2,4,1"):
    numbers = list(map(int, arr.split(",")))
    return {"steps": simulate_quick_sort(numbers)}

@app.get("/simulate/merge-sort")
def simulate_merge_sort_api(arr: str = "5,3,2,4,1"):
    numbers = list(map(int, arr.split(",")))
    return {"steps": simulate_merge_sort(numbers)}

@app.get("/simulate/binary-search")
def simulate_binary_search_api(arr: str = "1,2,3,4,5", target: int = 3):
    numbers = list(map(int, arr.split(",")))
    return {"steps": simulate_binary_search(numbers, target)}