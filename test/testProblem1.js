import { problem1 } from "../problem/problem1.js";
import { inventory } from "../data.js";

const result = problem1(inventory);

console.log(`Car 33 is a ${result.car_year} ${result.car_make} ${result.car_model}`);
