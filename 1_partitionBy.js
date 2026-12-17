const partitionBy = function (items, selectKey) {
  let previousKey = selectKey(items[0]);

  return items.slice(1).reduce(
    (acc, item) => {
      const currentKey = selectKey(item);

      if (currentKey === previousKey) {
        acc[acc.length - 1].push(item);
      } else {
        acc.push([item]);
      }

      previousKey = currentKey;
      return acc;
    },
    [[items[0]]],
  );
};

module.exports = { partitionBy };
