const chunk = function (items, size) {
  return items.reduce((acc, item) => {
    if (acc.length === 0 || acc.at(-1).length === size) {
      acc.push([]);
    }
    acc.at(-1).push(item);
    return acc;
  }, []);
};

module.exports = { chunk };
