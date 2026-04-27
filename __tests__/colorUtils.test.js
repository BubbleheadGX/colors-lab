const { isValidColorName } = require("../js/colorUtils");

test("valid color name passes validation", () => {
  expect(isValidColorName("Blue")).toBe(true);
});

test("empty color name fails validation", () => {
  expect(isValidColorName("")).toBe(false);
});

test("blank spaces fail validation", () => {
  expect(isValidColorName("   ")).toBe(false);
});