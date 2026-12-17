const intersection = function (firstItems, secondItems) {
  const array = [];

  return firstItems.filter((item) => {
    return secondItems.includes(item) && !array.includes(item)
      ? array.push(item)
      : false;
  });
};

module.exports = { intersection };
