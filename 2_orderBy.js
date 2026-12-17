const orderBy = function (items, selectValue, direction) {
  return items
    .map((item, index) => ({
      item,
      value: selectValue(item),
      index,
    }))
    .sort((a, b) => {
      const comparison = a.value < b.value ? -1 : a.value > b.value ? 1 : 0;

      return direction === "asc" ? comparison : -comparison;
    })
    .map((entry) => entry.item);
};

module.exports = { orderBy };
