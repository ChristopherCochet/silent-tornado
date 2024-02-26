import { Quiz } from "@/interfaces/Quiz"; // Adjust the import path as necessary
import { findTier } from "../../src/utils/findTier"; // Adjust the import path

describe("findTier function", () => {
  const quiz: Quiz = {
    lowMediumCutoff: 10,
    mediumHighCutoff: 20,
    lowScoreText: "Low",
    mediumScoreText: "Medium",
    highScoreText: "High",
  };

  it('should return "Low" for scores below the lowMediumCutoff', () => {
    expect(findTier(quiz, 9)).toBe("Low");
  });

  it('should return "Medium" for scores equal to the lowMediumCutoff and below the mediumHighCutoff', () => {
    expect(findTier(quiz, 10)).toBe("Medium");
    expect(findTier(quiz, 15)).toBe("Medium");
  });

  it('should return "Medium" for scores just below the mediumHighCutoff', () => {
    expect(findTier(quiz, 19)).toBe("Medium");
  });

  it('should return "High" for scores equal to the mediumHighCutoff', () => {
    expect(findTier(quiz, 20)).toBe("High");
  });

  it('should return "High" for scores above the mediumHighCutoff', () => {
    expect(findTier(quiz, 21)).toBe("High");
  });

  // Edge cases
  it('should handle negative scores by returning "Low"', () => {
    expect(findTier(quiz, -1)).toBe("Low");
  });

  it("should correctly classify the edge case where mediumHighCutoff is the same as lowMediumCutoff", () => {
    const edgeCaseQuiz: Quiz = {
      ...quiz,
      lowMediumCutoff: 15,
      mediumHighCutoff: 15,
    };
    expect(findTier(edgeCaseQuiz, 15)).toBe("High"); // Depending on implementation, adjust this expectation
  });
});
