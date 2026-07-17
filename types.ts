export type GateId = 1 | 2 | 3;

export type GateStatus = 'locked' | 'unlocked' | 'opening' | 'open';

export interface VentureStage {
  id: GateId;
  name: string;
  subtitle: string;
  from: string;
  to: string;
  theme: string;
  questions: {
    win: string;
    obstacle: string;
    nextMission: string;
    winPlaceholder: string;
    obstaclePlaceholder: string;
    nextMissionPlaceholder: string;
  };
}

export interface SageFeedback {
  achievement: string;
  risk: string;
  nextMission: string;
  insight: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
}

export interface Sparkle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  alpha: number;
}
