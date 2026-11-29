import { createBrowserRouter } from 'react-router-dom';
import { LandingPage } from '@/pages/LandingPage';
import { ExploreTrips } from '@/pages/ExploreTrips';
import { TripDetails } from '@/pages/TripDetails';
import { CreateTrip } from '@/pages/CreateTrip';
import { EditTrip } from '@/pages/EditTrip';
import { UserDashboard } from '@/pages/UserDashboard';
import { MyTrips } from '@/pages/MyTrips';
import { SavedTrips } from '@/pages/SavedTrips';
import { UserProfile } from '@/pages/UserProfile';
import { Notifications } from '@/pages/Notifications';
import { Login } from '@/pages/Login';
import { Register } from '@/pages/Register';
import { AdminDashboard } from '@/pages/AdminDashboard';
import { NotFound } from '@/pages/NotFound';

export const router = createBrowserRouter([
  { path: '/', element: <LandingPage /> },
  { path: '/explore', element: <ExploreTrips /> },
  { path: '/trips/:id', element: <TripDetails /> },
  { path: '/create-trip', element: <CreateTrip /> },
  { path: '/edit-trip/:id', element: <EditTrip /> },
  { path: '/dashboard', element: <UserDashboard /> },
  { path: '/my-trips', element: <MyTrips /> },
  { path: '/saved-trips', element: <SavedTrips /> },
  { path: '/profile/:id?', element: <UserProfile /> },
  { path: '/notifications', element: <Notifications /> },
  { path: '/login', element: <Login /> },
  { path: '/register', element: <Register /> },
  { path: '/admin', element: <AdminDashboard /> },
  { path: '*', element: <NotFound /> },
]);