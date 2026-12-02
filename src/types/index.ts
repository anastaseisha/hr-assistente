export type CandidateStatus = 'Подходит' | 'Сомнительно' | 'Не подходит';
export type VacancyStatus = 'Активна' | 'Срочно' | 'Черновик';
export type Platform = 'hh.ru' | 'SuperJob';
export type Priority = 'required' | 'preferred';

export interface Criterion {
  id: string;
  label: string;
  priority: Priority;
}

export interface Vacancy {
  id: string;
  title: string;
  department: string;
  city: string;
  platforms: Platform[];
  responses: number;
  funnelPercent: number;
  status: VacancyStatus;
  description: string;
  criteria: Criterion[];
}

export interface Evidence {
  title: string;
  description: string;
  match: boolean;
}

export interface Candidate {
  id: string;
  vacancyId: string;
  name: string;
  initials: string;
  skills: string;
  source: Platform;
  score: number;
  status: CandidateStatus;
  evidence: Evidence[];
  questions: string[];
  history?: {time:string; status:string; actor?:string}[];
}

export interface CandidateDecision {
  review: 'agree' | 'disagree' | null;
  action: 'invite' | 'reject' | null;
}

export interface AdaptationTask {
  id: string;
  text: string;
  owner?: string;
  due?: string;
}

export interface AdaptationStage {
  id: string;
  label: string;
  title: string;
  tasks: AdaptationTask[];
}

export interface Integration {
  platform: Platform;
  enabled: boolean;
  status?: string;
  lastSync?: string;
}

export interface DeletionRequest {
  id: string;
  candidateId: string;
  createdAt: string;
}

export interface AppData {
  metrics?: Record<string, number>;
  plans: Plan[];
  audit: AuditEntry[];
  users: User[];
  interviews: Interview[];
  settings?: Record<string,string>;
  syncLog: AuditEntry[];
  resumeFiles?: ResumeFile[];
  availability?: {userId:string; start:string; end:string; label:string; busy:boolean}[];
  vacancies: Vacancy[];
  candidates: Candidate[];
  candidateDecisions: Record<string, CandidateDecision>;
  completedTaskIds: string[];
  adaptationApproved: boolean;
  integrations: Integration[];
  deletionRequests: DeletionRequest[];
}
export interface Plan { id:string; name:string; start:string; approved:boolean; stages:AdaptationStage[]; completed:string[] }
export interface AuditEntry { id:string; time:string; actor:string; action:string; type:string }
export interface User { id:string; name:string; email:string; role:string; status:string }
export interface Interview { id:string; candidateId:string; name:string; time:string }

export interface ResumeFile { id:string; vacancyId:string; name:string; status: "В очереди"|"Анализ"|"Готово"|"Ошибка"; progress?:number; score?:number; error?:string; candidateId?:string }
