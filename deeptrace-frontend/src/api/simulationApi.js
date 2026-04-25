import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

export const getFactorialSimulation = async (n) => {
  const res = await API.get(`/simulate/factorial?n=${n}`);
  return res.data.steps;
};

export const getFibonacciSimulation = async (n) => {
  const res = await API.get(`/simulate/fibonacci?n=${n}`);
  return res.data.steps;
};

export const getBubbleSortSimulation = async (arr) => {
  const arrStr = arr.join(",");
  const res = await API.get(`/simulate/bubble-sort?arr=${arrStr}`);
  return res.data.steps;
};

export const getQuickSortSimulation = async (arr) => {
  const arrStr = arr.join(",");
  const res = await API.get(`/simulate/quick-sort?arr=${arrStr}`);
  return res.data.steps;
};

export const getMergeSortSimulation = async (arr) => {
  const arrStr = arr.join(",");
  const res = await API.get(`/simulate/merge-sort?arr=${arrStr}`);
  return res.data.steps;
};

export const getBinarySearchSimulation = async (arr, target) => {
  const arrStr = arr.join(",");
  const res = await API.get(`/simulate/binary-search?arr=${arrStr}&target=${target}`);
  return res.data.steps;
};