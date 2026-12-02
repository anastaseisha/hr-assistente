import {useEffect,useRef} from 'react';
import type {ReactNode} from 'react';
import {Panel,Button} from './UI';
import {useAppStore} from '../state/AppStore';
export function Empty({title,children}:{title:string;children?:ReactNode}){const {connected}=useAppStore();return <div className="empty-state"><div className="state-icon">○</div><h2>{connected?title:'Данные пока недоступны'}</h2><p className="muted">{connected?'': 'Данные появятся после подключения сервера.'}</p>{children}</div>}
export function Modal({title,close,children}:{title:string;close:()=>void;children:ReactNode}){const ref=useRef<HTMLDialogElement>(null);useEffect(()=>{ref.current?.showModal()},[]);return <dialog ref={ref} onCancel={e=>{e.preventDefault();close()}}><h2>{title}</h2>{children}<Button variant="secondary" onClick={close}>Отмена</Button></dialog>}
export function Loading(){return <div role="status" aria-label="Загрузка"><div className="metrics">{[1,2,3,4].map(i=><Panel key={i}><div className="skeleton"/><div className="skeleton"/></Panel>)}</div><Panel><div className="skeleton"/><div className="skeleton"/><div className="skeleton"/></Panel></div>}
