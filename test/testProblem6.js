import { problem6 } from "../problem/problem6.js";
import { inventory } from "../data.js";

const result = problem6(inventory);

console.log(JSON.stringify(result, null, 2));
