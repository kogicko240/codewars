function sumTwoSmallestNumbers(numbers) {
  const [a, b] = numbers.sort((x, y) => x - y);
  return a + b;
}
