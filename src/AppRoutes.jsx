import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import MainPage from './pages/MainPage';
import SignInPage from './pages/SignInPage';
import SignUpPage from './pages/SignUpPage';
import NewTaskPage from './pages/NewTaskPage';
import BrowseTaskPage from './pages/BrowseTaskPage';
import EditTaskPage from './pages/EditTaskPage';
import NotFoundPage from './pages/NotFoundPage';
import ExitPage from './pages/ExitPage';
import { useAuth } from './context/AuthContext';

function PrivateRoute() {
  const { isAuth } = useAuth();
  return isAuth ? <Outlet /> : <Navigate to="/signin" />;
}

function AppRoutes() {
  return (
    <Routes>
      <Route element={<PrivateRoute />}>
        <Route path="/" element={<MainPage />}>
          <Route path="new-task" element={<NewTaskPage />} />
          <Route path="browse-task/:id" element={<BrowseTaskPage />} />
          <Route path="edit-task/:id" element={<EditTaskPage />} />
          <Route path="exit" element={<ExitPage />} />
        </Route>
      </Route>
      <Route path="/signin" element={<SignInPage />} />
      <Route path="/signup" element={<SignUpPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default AppRoutes;