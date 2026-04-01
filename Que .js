function next_smaller(n) {
  let digits = String(n).split('');

  let i = digits.length - 2;
  while (i >= 0 && digits[i] <= digits[i + 1]) {
    i--;
  }

  if (i < 0) return -1;

  let j = digits.length - 1;
  while (digits[j] >= digits[i]) {
    j--;
  }

  [digits[i], digits[j]] = [digits[j], digits[i]];

  let right = digits.splice(i + 1).sort((a, b) => b - a);

  let result = digits.concat(right).join('');

  if (result[0] === '0') return -1;

  return Number(result);
}
console.log(next_smaller(21));
console.log(next_smaller(531));
console.log(next_smaller(2071));