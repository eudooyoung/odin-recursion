// Iterative solution
function fibs(n) {
  const fibArray = new Array(n);
  fibArray[0] = 0;
  fibArray[1] = 1;

  for (let i = 2; i < n; i++) {
    fibArray[i] = fibArray[i - 1] + fibArray[i - 2];
  }

  return fibArray;
}
console.table(fibs(8));

// Recursive solution returning array
function fibsRec(n) {
  let wrapper = [];
  if (n <= 0) {
    return wrapper;
  }

  wrapper = fibsRec(n - 1);
  const currentIdx = n - 1;
  if (n <= 2) {
    wrapper.push(currentIdx);
    return wrapper;
  }

  wrapper.push(wrapper[currentIdx - 1] + wrapper[currentIdx - 2]);
  return wrapper;
}
console.table(fibsRec(8));

// Recursive solution returning number and putting it in another array
function fibsRec2(n) {
  if (n <= 1) {
    return n;
  }

  return fibsRec2(n - 1) + fibsRec2(n - 2);
}

function generateFibArray(n) {
  const array = [];
  if (n === 0) {
    return array;
  }

  for (let i = 0; i < n; i++) {
    array.push(fibsRec2(i));
  }
  return array;
}
console.table(generateFibArray(8));
