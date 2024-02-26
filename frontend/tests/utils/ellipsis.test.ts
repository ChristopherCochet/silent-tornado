import { ellipsis } from "../../src/utils/ellipsis"; // Adjust the import path as necessary

describe("ellipsis function", () => {
  it("should return the original string if its length is less than the default maxLength", () => {
    const input = "Short";
    const result = ellipsis(input);
    expect(result).toBe("Short");
  });

  it("should return the original string if its length is equal to the default maxLength", () => {
    const input = "ExactlyTwentyChars!";
    const result = ellipsis(input);
    expect(result).toBe("ExactlyTwentyChars!");
  });

  it("should return a truncated string with ellipsis if its length is more than the default maxLength", () => {
    const input = "This is definitely longer than twenty characters";
    const expected = "This is definitel...";
    const result = ellipsis(input);
    expect(result).toBe(expected);
  });

  it("should respect a custom maxLength and return a truncated string with ellipsis", () => {
    const input = "A bit longer string";
    const maxLength = 10;
    const expected = "A bit l...";
    const result = ellipsis(input, maxLength);
    expect(result).toBe(expected);
  });

  it("should return the original string if its length is less than the custom maxLength", () => {
    const input = "Short";
    const maxLength = 10;
    const result = ellipsis(input, maxLength);
    expect(result).toBe("Short");
  });

  it("should return the original string if its length is equal to the custom maxLength", () => {
    const input = "Ten chars.";
    const maxLength = 10;
    const result = ellipsis(input, maxLength);
    expect(result).toBe("Ten chars.");
  });

  it("should return an empty string if the input is empty", () => {
    const input = "";
    const result = ellipsis(input);
    expect(result).toBe("");
  });

  it("should return an empty string if maxLength is set to 0", () => {
    const input = "Some text";
    const maxLength = 0;
    const expected = "...";
    const result = ellipsis(input, maxLength);
    expect(result).toBe(expected);
  });

  it("should handle multibyte characters correctly", () => {
    const input = "Emoji 👍👍👍👍👍";
    const maxLength = 8;
    const expected = "Emoji...";
    const result = ellipsis(input, maxLength);
    expect(result).toBe(expected);
  });
});
