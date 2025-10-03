// import * as fs from 'fs';

function findNthLuckyNumber(n: number): string {
  // Validate input first
  if (n < 1 || n > 1024) {
    throw new Error('Invalid input, N must be between 1 and 1024');
  }

  // Convert (n-1) to 10-bit binary representation
  const binaryValue = (n - 1).toString(2).padStart(10, '0');

  // Map binary to lucky number: 0 -> 4, 1 -> 7
  const luckyNumber = binaryValue
    .split('')
    .map((bit) => (bit === '0' ? '4' : '7'))
    .join('');

  return luckyNumber;
}
// Calculate and output result
const n = 5;
const result = findNthLuckyNumber(n);
console.log(result);
