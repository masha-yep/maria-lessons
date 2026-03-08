function generateFibonacci(max) {
  if(max < 0) return []

  let fib = [0, 1]
  let next = 1

  while (next <= max) {
    next = fib[fib.length - 1] + fib[fib.length - 2]
    if (next <= max) {
      fib.push(next)
    }
  }

  return fib;
}

console.log(generateFibonacci(100))