import { createContext,useContext,useState,useEffect,useCallback } from 'react';
import type { ReactNode } from 'react';
import type { AppData, Vacancy, CandidateDecision } from '../types';
import type { HrRepository } from '../repository/contracts';
import { repository as defaultRepository } from '../repository';
const empty:AppData={vacancies:[],candidates:[],candidateDecisions:{},completedTaskIds:[],adaptationApproved:false,integrations:[],deletionRequests:[],plans:[],audit:[],users:[],interviews:[],syncLog:[]};
interface Store {data:AppData; connected:boolean; loading:boolean; busy:boolean; error:string|null; clearError:()=>void; reload:()=>Promise<void>; run:(operation:string,payload?:unknown)=>Promise<boolean>; saveVacancy:(v:Vacancy)=>Promise<boolean>; saveCandidateDecision:(id:string,c:Partial<CandidateDecision>)=>Promise<boolean>}
const Context=createContext<Store|null>(null);
export function AppStoreProvider({children,repository=defaultRepository}:{children:ReactNode;repository?:HrRepository}){
 const [data,setData]=useState(empty),[loading,setLoading]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState<string|null>(null);
 const reload=useCallback(async()=>{if(!repository)return;setLoading(true);setError(null);try{setData(await repository.load())}catch(e){setError(e instanceof Error?e.message:'Не удалось загрузить данные')}finally{setLoading(false)}},[repository]);
 useEffect(()=>{void reload()},[reload]);
 async function perform(fn:(r:HrRepository)=>Promise<void>){if(!repository){setError('Сервер не подключён. Операция недоступна.');return false}setBusy(true);setError(null);try{await fn(repository);return true}catch(e){setError(e instanceof Error?e.message:'Не удалось выполнить операцию');return false}finally{setBusy(false)}}
 const run=async(operation:string,payload?:unknown)=>{const ok=await perform(r=>r.execute(operation,payload));if(ok&&!['login','resetPassword','requestAccess','newPassword','logout'].includes(operation))await reload();return ok};
 return <Context.Provider value={{data,connected:!!repository,loading,busy,error,clearError:()=>setError(null),reload,run,saveVacancy:async v=>{const ok=await perform(r=>r.saveVacancy(v));if(ok)await reload();return ok},saveCandidateDecision:async(id,c)=>{const ok=await perform(r=>r.saveCandidateDecision(id,c));if(ok)await reload();return ok}}}>{children}</Context.Provider>
}
export function useAppStore(){const s=useContext(Context);if(!s)throw Error('Missing provider');return s}
