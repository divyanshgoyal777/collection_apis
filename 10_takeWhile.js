const takeWhile = function (items, predicate) {
  let canTake = true;

  return items.reduce((acc, item) => {
    if (!predicate(item)) {
      canTake = false;
    }
    if (predicate(item) && canTake) {
      acc.push(item);
    }
    return acc;
  }, []);
};

module.exports = { takeWhile };
