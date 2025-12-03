import { problem4 } from "../problem/problem4.js";
import { problem5 } from "../problem/problem5.js";
import { inventory } from "../data.js";

const years = problem4(inventory);
const olderCars = problem5(years);

console.log("Older cars count:", olderCars.length);
console.log(olderCars);
