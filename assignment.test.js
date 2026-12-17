const assert = require("node:assert");
const { describe, it } = require("node:test");
const { partitionBy } = require("./1_partitionBy");
const { orderBy } = require("./2_orderBy");
const { difference } = require("./3_difference");
const { intersection } = require("./4_intersection");
const { drop } = require("./5_drop");
const { take } = require("./6_take");
const { pick } = require("./7_pick");
const { chunk } = require("./8_chunk");
const { compact } = require("./9_compact");
const { takeWhile } = require("./10_takeWhile");
const { dropWhile } = require("./11_dropWhile");
const { distinct } = require("./12_distinct");
const { dedupe } = require("./13_dedupe");

describe("Split the array into consecutive groups", () => {
  it(
    "should return [[1, 3], [2, 4], [5]]",
    assert.deepStrictEqual(
      partitionBy([1, 3, 2, 4, 5], (n) => n % 2),
      [[1, 3], [2, 4], [5]],
    ),
  );
  it(
    "should return [[1, 3], [2, 4], [5]]",
    assert.deepStrictEqual(
      partitionBy([0, 0, 0, 1, 1, 1, 0], (n) => n % 2),
      [[0, 0, 0], [1, 1, 1], [0]],
    ),
  );
  it(
    "should return [[1, 3], [2, 4], [5]]",
    assert.deepStrictEqual(
      partitionBy([2], (n) => n % 3),
      [[2]],
    ),
  );
});

describe("Sort the items by the values returned by the selector.", () => {
  it(
    `should return ["elephant", "ant", "cat"]`,
    assert.deepStrictEqual(
      orderBy(["ant", "elephant", "cat"], (word) => word.length, "desc"),
      ["elephant", "ant", "cat"],
    ),
  );
});

describe("Return items from the first array whose values are absent from the second.", () => {
  it(
    `should return [1,1]`,
    assert.deepStrictEqual(difference([3, 1, 2, 1], [2, 3]), [1, 1]),
  );
  it(
    `should return []`,
    assert.deepStrictEqual(difference([3, 1, 2, 1], [3, 1, 2, 1]), []),
  );
  it(
    `should return [0,0]`,
    assert.deepStrictEqual(
      difference([0, 3, 1, 2, 1, 0], [3, 1, 2, 1]),
      [0, 0],
    ),
  );
});

describe("Return the values found in both arrays.", () => {
  it(
    `should return []`,
    assert.deepStrictEqual(intersection([3, 1, 2, 1], []), []),
  );
  it(
    `should return [3, 2]`,
    assert.deepStrictEqual(intersection([3, 1, 3, 2], [2, 3, 4]), [3, 2]),
  );
  it(
    `should return [3,1,2]`,
    assert.deepStrictEqual(intersection([3, 1, 2, 1], [3, 1, 2, 1]), [3, 1, 2]),
  );
});

describe("Skip the first count items and return the rest.", () => {
  it(
    `should return [10, 20, 30, 40]`,
    assert.deepStrictEqual(drop([10, 20, 30, 40], 0), [10, 20, 30, 40]),
  );
  it(
    `should return [30, 40]`,
    assert.deepStrictEqual(drop([10, 20, 30, 40], 2), [30, 40]),
  );
  it(`should return []`, assert.deepStrictEqual(drop([10, 20, 30, 40], 4), []));
  it(
    `should return []`,
    assert.deepStrictEqual(drop([10, 20, 30, 40], 34), []),
  );
});

describe("Return the first count items.", () => {
  it(
    `should return [10, 20, 30, 40]`,
    assert.deepStrictEqual(take([10, 20, 30, 40], 0), []),
  );
  it(
    `should return [10, 20]`,
    assert.deepStrictEqual(take([10, 20, 30, 40], 2), [10, 20]),
  );
  it(
    `should return [10, 20, 30, 40]`,
    assert.deepStrictEqual(take([10, 20, 30, 40], 4), [10, 20, 30, 40]),
  );
  it(
    `should return [10, 20, 30, 40]`,
    assert.deepStrictEqual(take([10, 20, 30, 40], 34), [10, 20, 30, 40]),
  );
});

describe("Create an object containing the requested own properties.", () => {
  it(
    `should return { name: "Asha", score: 0 }`,
    assert.deepStrictEqual(
      pick({ name: "Asha", score: 0, team: "Blue" }, ["name", "score", "city"]),
      { name: "Asha", score: 0 },
    ),
  );
  it(
    `should return { name: "Asha" }`,
    assert.deepStrictEqual(
      pick({ name: "Asha", scored: 0, team: "Blue" }, [
        "name",
        "score",
        "city",
      ]),
      { name: "Asha" },
    ),
  );
  it(
    `should return {}`,
    assert.deepStrictEqual(
      pick({ name: "Asha", score: 0, team: "Blue" }, []),
      {},
    ),
  );
});

describe("Split the array into consecutive groups of size items.", () => {
  it(
    `should return [[1], [2], [3], [4], [5]]`,
    assert.deepStrictEqual(chunk([1, 2, 3, 4, 5], 1), [
      [1],
      [2],
      [3],
      [4],
      [5],
    ]),
  );
  it(
    `should return [[1,2], [3,4], [5]]`,
    assert.deepStrictEqual(chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]),
  );
  it(
    `should return [[1,2,3], [4,5]]`,
    assert.deepStrictEqual(chunk([1, 2, 3, 4, 5], 3), [
      [1, 2, 3],
      [4, 5],
    ]),
  );
  it(
    `should return [[1,2,3,4], [5]]`,
    assert.deepStrictEqual(chunk([1, 2, 3, 4, 5], 4), [[1, 2, 3, 4], [5]]),
  );
});

describe("Keep only truthy values in their original order.", () => {
  it(
    `should return []`,
    assert.deepStrictEqual(compact([0, false, "", null]), []),
  );
  it(
    `should return ["0"]`,
    assert.deepStrictEqual(compact([0, "0", false, "", null]), ["0"]),
  );
  it(
    `should return ["0", 2, "hi", []]`,
    assert.deepStrictEqual(compact([0, "0", false, 2, "", null, "hi", []]), [
      "0",
      2,
      "hi",
      [],
    ]),
  );
});

describe("Return items from the start while the predicate returns true.", () => {
  it(
    `should return [2, 4]`,
    assert.deepStrictEqual(
      takeWhile([2, 4, 1, 6], (n) => n % 2 === 0),
      [2, 4],
    ),
  );
  it(
    `should return []`,
    assert.deepStrictEqual(
      takeWhile([1, 4, 1, 6], (n) => n % 2 === 0),
      [],
    ),
  );
  it(
    `should return [2, 4, 12, 12]`,
    assert.deepStrictEqual(
      takeWhile([2, 4, 12, 12], (n) => n % 2 === 0),
      [2, 4, 12, 12],
    ),
  );
});

describe("Skip items from the start while the predicate returns true.", () => {
  it(
    `should return []`,
    assert.deepStrictEqual(
      dropWhile([2, 4, 2, 6], (n) => n % 2 === 0),
      [],
    ),
  );
  it(
    `should return [1, 6]`,
    assert.deepStrictEqual(
      dropWhile([2, 4, 1, 6], (n) => n % 2 === 0),
      [1, 6],
    ),
  );
  it(
    `should return [1, 4, 1, 6]`,
    assert.deepStrictEqual(
      dropWhile([1, 4, 1, 6], (n) => n % 2 === 0),
      [1, 4, 1, 6],
    ),
  );
});

describe("Return each value once, in the order it first appears.", () => {
  it(
    `should return [3, 1, 2]`,
    assert.deepStrictEqual(distinct([3, 1, 3, 2, 1]), [3, 1, 2]),
  );
  it(
    `should return [3, 1, 2]`,
    assert.deepStrictEqual(distinct([3, 1, 3, 2, 1, 1, 1]), [3, 1, 2]),
  );
  it(
    `should return [3, 2]`,
    assert.deepStrictEqual(distinct([3, 2, 3, 2]), [3, 2]),
  );
});

describe("Keep one copy of each run of consecutive equal values.", () => {
  it(
    `should return [1, 2, 1]`,
    assert.deepStrictEqual(dedupe([1, 1, 2, 2, 1, 1]), [1, 2, 1]),
  );
  it(
    `should return [1, 2, 1]`,
    assert.deepStrictEqual(
      dedupe([1, 1, 2, 2, 2, 2, 1, 2, 1]),
      [1, 2, 1, 2, 1],
    ),
  );
  it(
    `should return [1, 2, 1]`,
    assert.deepStrictEqual(dedupe([1, 1, 2, 2, 2, 2, 2, 2, 1, 1]), [1, 2, 1]),
  );
});
