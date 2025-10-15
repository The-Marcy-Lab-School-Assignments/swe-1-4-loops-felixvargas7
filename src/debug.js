const brokenLoop = (start, end) => {
  let result = '';
  for (let i = start; i <= end; i += 1) {
    result += i;
  }
  return result;
};

const brokenNested = () => {
  let result = '';
  for (let s = 0; s < 2; s++) {
    for (let i = 0; i < 10; i++) {
      result += `-${s}${i}`;
    }
  }
  return result.slice(1);
};

module.exports = {
  brokenLoop,
  brokenNested,
};
