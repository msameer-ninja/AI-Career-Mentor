
export enum View {
  Resume,
  Interview,
  Skills,
  Goals,
  Advice,
}

export interface ChatMessage {
  role: 'user' | 'model' | 'system';
  content: string;
}

export interface GoalStep {
  title: string;
  description: string;
  milestone: string;
}
