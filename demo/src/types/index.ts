export type Phase = "intro" | "gather" | "decompose" | "spec" | "build";

export interface Question {
  id: string;
  type: "choice" | "text";
  question: string;
  options?: string[];
  placeholder?: string;
}

export interface QAResponse {
  questionId: string;
  answer: string;
}

export interface CognitivePhase {
  name: "Comprehension" | "Generation" | "Analysis" | "Communication";
  description: string;
  inputs: string[];
  outputs: string[];
  automatable: boolean;
  auditCapability: "high" | "medium" | "low";
  prompt?: string;
}

export interface ProcessSpec {
  processName: string;
  summary: string;
  imaginaryWrapper: string;
  phases: CognitivePhase[];
  dataIntegrations: string[];
  productionVsLearning: string;
}

export interface MakeBlueprint {
  name: string;
  flow: MakeModule[];
}

export interface MakeModule {
  id: number;
  module: string;
  version: number;
  mapper: Record<string, unknown>;
  metadata: {
    designer: { x: number; y: number };
  };
}
