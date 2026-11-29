import { Routes, Route, Navigate } from 'react-router-dom';
import MainPage from './pages/MainPage';
import SignInPage from './pages/SignInPage';
import SignUpPage from './pages/SignUpPage';
import NewTaskPage from './pages/NewTaskPage';
import BrowseTaskPage from './pages/BrowseTaskPage';
import EditTaskPage from './pages/EditTaskPage';
import NotFoundPage from './pages/NotFoundPage';
import ExitPage from './pages/ExitPage';

function AppRoutes({ isAuth, setIsAuth }) {
  return (
    <Routes>
      <Route 
        path="/" 
        element={isAuth ? <MainPage /> : <Navigate to="/signin" />} 
      >
        <Route path="new-task" element={<NewTaskPage />} />
        <Route path="browse-task/:id" element={<BrowseTaskPage />} />
        <Route path="edit-task/:id" element={<EditTaskPage />} />
        <Route path="exit" element={<ExitPage />} />
      </Route>

      <Route path="/signin" element={<SignInPage setIsAuth={setIsAuth} />} />
      <Route path="/signup" element={<SignUpPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default AppRoutes;