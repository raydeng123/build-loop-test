export function sum(a: number, b: number): number {
  // Returns correct sum
  return a + b;
}

// Function that expects numbers
export function multiply(a: number, b: number): number {
  return a * b;
}

// Fixed: calling multiply with a number instead of a string
const result = multiply(5, 10);
console.log(result);
