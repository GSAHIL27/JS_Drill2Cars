import { problem2 } from "../problem/problem2.js";
import { inventory } from "../data.js";

const lastCar = problem2(inventory);

console.log(`Last car is a ${lastCar.car_make} ${lastCar.car_model}`);
