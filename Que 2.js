function largestOfThree(a, b, c) {
  let largest = a;

  if (b > largest) {
    largest = b;
  }

  if (c > largest) {
    largest = c;
  }

  return largest;
}

// Example
console.log(largestOfThree(10, 25, 15)); // 25