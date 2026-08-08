import { describe, expect, it } from "vitest";
import { MAX_QUESTIONS, MIN_QUESTIONS, isValid, validateInterviewSettings } from "./validation";
import type { InterviewSettings } from "./types";

const baseSettings: InterviewSettings = {
  targetRole: "Frontend Engineer",
  interviewType: "Mixed",
  difficulty: "Intermediate",
  numberOfQuestions: 5,
};

describe("validateInterviewSettings", () => {
  it("passes with valid settings", () => {
    expect(isValid(validateInterviewSettings(baseSettings))).toBe(true);
  });

  it("requires a target role", () => {
    const errors = validateInterviewSettings({ ...baseSettings, targetRole: "" });
    expect(errors.targetRole).toBeDefined();
  });

  it("rejects whitespace-only target role", () => {
    const errors = validateInterviewSettings({ ...baseSettings, targetRole: "   " });
    expect(errors.targetRole).toBeDefined();
  });

  it(`rejects numberOfQuestions below ${MIN_QUESTIONS}`, () => {
    const errors = validateInterviewSettings({ ...baseSettings, numberOfQuestions: 2 });
    expect(errors.numberOfQuestions).toBeDefined();
  });

  it(`rejects numberOfQuestions above ${MAX_QUESTIONS}`, () => {
    const errors = validateInterviewSettings({ ...baseSettings, numberOfQuestions: 12 });
    expect(errors.numberOfQuestions).toBeDefined();
  });

  it("accepts boundary values", () => {
    expect(isValid(validateInterviewSettings({ ...baseSettings, numberOfQuestions: MIN_QUESTIONS }))).toBe(true);
    expect(isValid(validateInterviewSettings({ ...baseSettings, numberOfQuestions: MAX_QUESTIONS }))).toBe(true);
  });

  it("rejects non-integer numberOfQuestions", () => {
    const errors = validateInterviewSettings({ ...baseSettings, numberOfQuestions: 5.5 });
    expect(errors.numberOfQuestions).toBeDefined();
  });

  it("rejects the Mixed + 12 questions example scenario", () => {
    const errors = validateInterviewSettings({
      ...baseSettings,
      interviewType: "Mixed",
      numberOfQuestions: 12,
    });
    expect(isValid(errors)).toBe(false);
  });
});