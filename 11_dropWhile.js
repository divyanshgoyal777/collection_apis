const dropWhile = function (items, predicate) {
  let canDrop = true;

  return items.reduce((acc, item) => {
    if (canDrop && predicate(item)) {
      return acc;
    }

    canDrop = false;
    acc.push(item);

    return acc;
  }, []);
};

console.log(dropWhile([2, 4, 1, 6], (n) => n % 2 === 0));

module.exports = { dropWhile };
