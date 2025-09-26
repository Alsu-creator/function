function findPerfectNumbers(arr) {
  function sumOfDivisors(n) {
    let sum = 0;
    for (let i = 1; i <= n / 2; i++) {
      if (n % i === 0) {
        sum += i;
      }
    }
    return sum;
  }

  return arr.filter((num) => num > 0 && sumOfDivisors(num) === num);
}