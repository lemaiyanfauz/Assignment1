function next_smaller(n) {
  let digits = String(n).split('');

  // Step 1: find pivot
  let i = digits.length - 2;
  while (i >= 0 && digits[i] <= digits[i + 1]) {
    i--;
  }

  if (i < 0) return -1;

  // Step 2: find largest digit smaller than pivot
  let j = digits.length - 1;
  while (digits[j] >= digits[i]) {
    j--;
  }

  // Step 3: swap
  [digits[i], digits[j]] = [digits[j], digits[i]];

  // Step 4: sort remaining digits descending
  let right = digits.splice(i + 1).sort((a, b) => b - a);

  let result = digits.concat(right).join('');

  // Step 5: check leading zero
  if (result[0] === '0') return -1;

  return Number(result);
}