import { createBrowserRouter } from 'react-router';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { Dashboard } from './pages/Dashboard';
import { MemberDashboard } from './pages/MemberDashboard';
import { TrainerDashboard } from './pages/TrainerDashboard';
import { AdminDashboard } from './pages/AdminDashboard';
import { ReceptionistDashboard } from './pages/ReceptionistDashboard';
import { WorkoutDietBuilder } from './pages/WorkoutDietBuilder';
import { ProgressTracking } from './pages/ProgressTracking';
import { MerchandiseStore } from './pages/MerchandiseStore';
import { MembersListPage } from './pages/MembersListPage';
import { TrainersListPage } from './pages/TrainersListPage';
import { SchedulePage } from './pages/SchedulePage';
import { BillingPage } from './pages/BillingPage';
import { SettingsPage } from './pages/SettingsPage';
import { MessagesPage } from './pages/MessagesPage';
import { CheckInPage } from './pages/CheckInPage';
import { RootLayout } from './layouts/RootLayout';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      { index: true, Component: LandingPage },
      { path: 'login', Component: LoginPage },
      { path: 'dashboard', Component: Dashboard },
      { path: 'member', Component: MemberDashboard },
      { path: 'trainer', Component: TrainerDashboard },
      { path: 'admin', Component: AdminDashboard },
      { path: 'receptionist', Component: ReceptionistDashboard },
      { path: 'workout-builder', Component: WorkoutDietBuilder },
      { path: 'progress', Component: ProgressTracking },
      { path: 'store', Component: MerchandiseStore },
      { path: 'admin/members', Component: MembersListPage },
      { path: 'admin/trainers', Component: TrainersListPage },
      { path: 'admin/schedule', Component: SchedulePage },
      { path: 'admin/billing', Component: BillingPage },
      { path: 'admin/settings', Component: SettingsPage },
      { path: 'trainer/messages', Component: MessagesPage },
      { path: 'trainer/schedule', Component: SchedulePage },
      { path: 'receptionist/checkin', Component: CheckInPage },
      { path: 'settings', Component: SettingsPage },
    ],
  },
]);