const difference = function (items, excludedItems) {
  return items.filter((item) => !excludedItems.includes(item));
};

module.exports = { difference };
