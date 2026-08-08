import type { InterviewSettings, InterviewSettingsFormErrors } from "./types";

export const MIN_QUESTIONS = 3;
export const MAX_QUESTIONS = 10;

export function validateInterviewSettings(
  settings: InterviewSettings
): InterviewSettingsFormErrors {
  const errors: InterviewSettingsFormErrors = {};

  if (!settings.targetRole.trim()) {
    errors.targetRole = "Target role is required.";
  }

  if (
    !Number.isInteger(settings.numberOfQuestions) ||
    settings.numberOfQuestions < MIN_QUESTIONS ||
    settings.numberOfQuestions > MAX_QUESTIONS
  ) {
    errors.numberOfQuestions = `Number of questions must be between ${MIN_QUESTIONS} and ${MAX_QUESTIONS}.`;
  }

  return errors;
}

export function isValid(errors: InterviewSettingsFormErrors): boolean {
  return Object.keys(errors).length === 0;
}