const distinct = function (items) {
  return items.reduce((acc, item) => {
    if (acc.includes(item)) {
      return acc;
    }
    acc.push(item);
    return acc;
  }, []);
};

console.log(distinct([3, 1, 3, 2, 1]));

module.exports = { distinct };
