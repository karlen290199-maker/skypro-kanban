import { useState } from 'react';
import { BrowserRouter, useLocation } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { GlobalStyle } from './GlobalStyle';
import Header from './components/Header/Header';
import AppRoutes from './AppRoutes';
import { AuthProvider, useAuth } from './context/AuthContext';
import { TaskProvider } from './context/TaskContext';
import { lightTheme, darkTheme } from './theme';

function AppContent() {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const location = useLocation();
  const isAuthPage = location.pathname === '/signin' || location.pathname === '/signup';

  return (
    <>
      <div className="wrapper">
        {!isAuthPage && (
          <Header
            toggleMenu={() => setIsUserMenuOpen(!isUserMenuOpen)}
            isOpen={isUserMenuOpen}
          />
        )}
        <AppRoutes />
      </div>
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
}

function ThemeWrapper() {
  const { isDarkTheme } = useAuth();

  return (
    <ThemeProvider theme={isDarkTheme ? darkTheme : lightTheme}>
      <GlobalStyle />
      <AppContent />
    </ThemeProvider>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <TaskProvider>
          <ThemeWrapper />
        </TaskProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;