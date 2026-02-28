import { describe, expect, test } from "vitest";
import { cleanInput } from "./repl";

describe.each([
  {
    input: "  hello  world  ",
    expected: ["hello", "world"],
  },
  {
    input: "Charmander Bulbasaur PIKACHU",
    expected: ["charmander", "bulbasaur", "pikachu"],
  },
  {
    input: "\n\t  spaced   out \t words \n",
    expected: ["spaced", "out", "words"],
  },
  {
    input: "SINGLE",
    expected: ["single"],
  },
])("cleanInput($input)", ({ input, expected }) => {
  test(`Expected: ${expected.join(",")}`, () => {
    const actual = cleanInput(input);

    expect(actual).toHaveLength(expected.length);
    for (const i in expected) {
      expect(actual[i]).toBe(expected[i]);
    }
  });
});
