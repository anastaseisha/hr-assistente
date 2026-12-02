import type { AppData, Vacancy, CandidateDecision } from '../types';
export interface HrRepository {
 load(): Promise<AppData>;
 saveVacancy(vacancy: Vacancy): Promise<void>;
 saveCandidateDecision(id:string, changes:Partial<CandidateDecision>):Promise<void>;
 execute(operation:string, payload:unknown):Promise<void>;
}
