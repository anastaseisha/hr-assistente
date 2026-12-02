import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { AppStoreProvider } from './state/AppStore';
import { Overview } from './pages/Overview';
import { Vacancies } from './pages/Vacancies';
import { VacancyEditor } from './pages/VacancyEditor';
import { Candidates } from './pages/Candidates';
import { CandidateDetail } from './pages/CandidateDetail';
import { Adaptation } from './pages/Adaptation';
import { Analytics } from './pages/Analytics';
import { Settings } from './pages/Settings';
import { NotFound } from './pages/NotFound';
import {Audit,Users,Integrations,Interview,Upload} from './pages/Additional';
import {Auth} from './pages/Auth';
import './styles.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AppStoreProvider>
      <BrowserRouter>
        <Routes>
          <Route path="login" element={<Auth key="login" mode="login"/>}/>
          <Route path="forgot-password" element={<Auth key="reset" mode="resetPassword"/>}/>
          <Route path="request-access" element={<Auth key="access" mode="requestAccess"/>}/>
          <Route path="reset-password" element={<Auth key="new" mode="newPassword"/>}/>
          <Route element={<Layout />}>
            <Route path="candidates/upload" element={<Upload/>}/>
            <Route path="candidates/:id/interview" element={<Interview/>}/>
            <Route path="settings/audit" element={<Audit/>}/>
            <Route path="settings/users" element={<Users/>}/>
            <Route path="settings/integrations" element={<Integrations/>}/>
            <Route index element={<Overview />} />
            <Route path="vacancies" element={<Vacancies />} />
            <Route path="vacancies/new" element={<VacancyEditor />} />
            <Route path="vacancies/:id/edit" element={<VacancyEditor />} />
            <Route path="candidates" element={<Candidates />} />
            <Route path="candidates/:id" element={<CandidateDetail />} />
            <Route path="adaptation" element={<Adaptation />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="settings" element={<Settings />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppStoreProvider>
  </React.StrictMode>
);
