export type InterviewType = "HR" | "Technical" | "Mixed";
export type DifficultyLevel = "Beginner" | "Intermediate" | "Advanced";

export interface InterviewSettings {
  targetRole: string;
  interviewType: InterviewType;
  difficulty: DifficultyLevel;
  numberOfQuestions: number;
}

export interface InterviewSettingsFormErrors {
  targetRole?: string;
  numberOfQuestions?: string;
}