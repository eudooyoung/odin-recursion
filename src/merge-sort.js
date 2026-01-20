function mergeSort(arr) {
  const mid = Number.parseInt(arr.length / 2);
  if (mid < 1) {
    return arr;
  }

  let leftSubArr = arr.slice(0, mid);
  let rightSubArr = arr.slice(mid);

  leftSubArr = mergeSort(leftSubArr);
  rightSubArr = mergeSort(rightSubArr);

  const mergedArr = new Array(arr.length);
  let i = 0,
    j = 0,
    k = 0;

  for (; i < leftSubArr.length && j < rightSubArr.length; k++) {
    if (leftSubArr[i] < rightSubArr[j]) {
      mergedArr[k] = leftSubArr[i];
      i++;
    } else {
      mergedArr[k] = rightSubArr[j];
      j++;
    }
  }

  for (; i < leftSubArr.length; i++) {
    mergedArr[k] = leftSubArr[i];
    k++;
  }

  for (; j < rightSubArr.length; j++) {
    mergedArr[k] = rightSubArr[j];
    k++;
  }

  return mergedArr;
}

console.log(mergeSort([3, 2, 1, 13, 8, 5, 0, 1]));
