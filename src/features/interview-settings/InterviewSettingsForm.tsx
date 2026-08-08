"use client";

import { useState, type FormEvent } from "react";
import type {
  DifficultyLevel,
  InterviewSettings,
  InterviewSettingsFormErrors,
  InterviewType,
} from "./types";
import {
  MAX_QUESTIONS,
  MIN_QUESTIONS,
  isValid,
  validateInterviewSettings,
} from "./validation";

type SaveStatus = "idle" | "saving" | "success" | "error";

const INTERVIEW_TYPES: InterviewType[] = ["HR", "Technical", "Mixed"];
const DIFFICULTY_LEVELS: DifficultyLevel[] = ["Beginner", "Intermediate", "Advanced"];

const DEFAULT_SETTINGS: InterviewSettings = {
  targetRole: "",
  interviewType: "Mixed",
  difficulty: "Intermediate",
  numberOfQuestions: 5,
};

export interface InterviewSettingsFormProps {
  initialSettings?: InterviewSettings;
  /** Called with validated settings on submit. Throw to trigger the error state. */
  onSave?: (settings: InterviewSettings) => Promise<void>;
}

export function InterviewSettingsForm({
  initialSettings = DEFAULT_SETTINGS,
  onSave,
}: InterviewSettingsFormProps) {
  const [settings, setSettings] = useState<InterviewSettings>(initialSettings);
  const [errors, setErrors] = useState<InterviewSettingsFormErrors>({});
  const [status, setStatus] = useState<SaveStatus>("idle");
  const [saveErrorMessage, setSaveErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validateInterviewSettings(settings);
    setErrors(validationErrors);

    if (!isValid(validationErrors)) {
      setStatus("idle");
      return;
    }

    setStatus("saving");
    setSaveErrorMessage(null);

    try {
      if (onSave) {
        await onSave(settings);
      }
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setSaveErrorMessage(
        err instanceof Error ? err.message : "Something went wrong while saving."
      );
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="max-w-md space-y-6">
      {/* Target role */}
      <div className="space-y-1.5">
        <label htmlFor="targetRole" className="block text-sm font-medium text-gray-900">
          Target role <span aria-hidden="true">*</span>
        </label>
        <input
          id="targetRole"
          type="text"
          required
          value={settings.targetRole}
          onChange={(e) =>
            setSettings((prev) => ({ ...prev, targetRole: e.target.value }))
          }
          aria-invalid={Boolean(errors.targetRole)}
          aria-describedby={errors.targetRole ? "targetRole-error" : undefined}
          placeholder="e.g. Frontend Engineer"
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {errors.targetRole && (
          <p id="targetRole-error" role="alert" className="text-sm text-red-600">
            {errors.targetRole}
          </p>
        )}
      </div>

      {/* Interview type */}
      <fieldset className="space-y-2">
        <legend className="text-sm font-medium text-gray-900">Interview type</legend>
        <div className="flex flex-wrap gap-4">
          {INTERVIEW_TYPES.map((type) => (
            <label key={type} className="flex items-center gap-2 text-sm text-gray-700">
              <input
                type="radio"
                name="interviewType"
                value={type}
                checked={settings.interviewType === type}
                onChange={() => setSettings((prev) => ({ ...prev, interviewType: type }))}
                className="h-4 w-4 border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              {type}
            </label>
          ))}
        </div>
      </fieldset>

      {/* Difficulty */}
      <fieldset className="space-y-2">
        <legend className="text-sm font-medium text-gray-900">Difficulty</legend>
        <div className="flex flex-wrap gap-4">
          {DIFFICULTY_LEVELS.map((level) => (
            <label key={level} className="flex items-center gap-2 text-sm text-gray-700">
              <input
                type="radio"
                name="difficulty"
                value={level}
                checked={settings.difficulty === level}
                onChange={() => setSettings((prev) => ({ ...prev, difficulty: level }))}
                className="h-4 w-4 border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              {level}
            </label>
          ))}
        </div>
      </fieldset>

      {/* Number of questions */}
      <div className="space-y-1.5">
        <label htmlFor="numberOfQuestions" className="block text-sm font-medium text-gray-900">
          Number of questions ({MIN_QUESTIONS}–{MAX_QUESTIONS})
        </label>
        <input
          id="numberOfQuestions"
          type="number"
          min={MIN_QUESTIONS}
          max={MAX_QUESTIONS}
          value={settings.numberOfQuestions}
          onChange={(e) =>
            setSettings((prev) => ({
              ...prev,
              numberOfQuestions: Number(e.target.value),
            }))
          }
          aria-invalid={Boolean(errors.numberOfQuestions)}
          aria-describedby={errors.numberOfQuestions ? "numberOfQuestions-error" : undefined}
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {errors.numberOfQuestions && (
          <p id="numberOfQuestions-error" role="alert" className="text-sm text-red-600">
            {errors.numberOfQuestions}
          </p>
        )}
      </div>

      {/* Save + status */}
      <div className="space-y-2">
        <button
          type="submit"
          disabled={status === "saving"}
          className="inline-flex items-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "saving" ? "Saving..." : "Save"}
        </button>

        {status === "success" && (
          <p role="status" className="text-sm text-green-600">
            Settings saved successfully.
          </p>
        )}
        {status === "error" && (
          <p role="alert" className="text-sm text-red-600">
            {saveErrorMessage ?? "Failed to save settings."}
          </p>
        )}
      </div>
    </form>
  );
}