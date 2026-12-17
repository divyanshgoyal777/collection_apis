const dedupe = function (items) {
  return items.filter((item, index) => item !== items[index - 1]);
};

module.exports = { dedupe };
