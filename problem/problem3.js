function problem3(inventory) {
  return inventory
    .map(car => car.car_model)
    .sort();
}
export { problem3 };
