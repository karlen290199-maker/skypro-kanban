import { useState, useEffect, useRef } from 'react';
import { BrowserRouter, useLocation } from 'react-router-dom';
import { GlobalStyle } from './GlobalStyle';
import Header from './components/Header/Header';
import AppRoutes from './AppRoutes';
import { AuthProvider, useAuth } from './context/AuthContext';
import { TaskProvider } from './context/TaskContext';

function AppContent() {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const { isDarkTheme } = useAuth();
  const location = useLocation();
  const isAuthPage = location.pathname === '/signin' || location.pathname === '/signup';
  const wrapperRef = useRef(null);

  useEffect(() => {
  const bg = isDarkTheme ? '#151419' : '#F1F1F1';
  const color = isDarkTheme ? '#FFFFFF' : '#000000';
  
  if (wrapperRef.current) {
    wrapperRef.current.style.backgroundColor = bg;
    wrapperRef.current.style.color = color;
    wrapperRef.current.style.minHeight = '100vh';
  }
  
  const main = document.querySelector('main');
  if (main) {
    main.style.backgroundColor = isDarkTheme ? '#151419' : '#EAEEF6';
  }
  
  const header = document.querySelector('header');
  if (header) {
    header.style.backgroundColor = isDarkTheme ? '#20202A' : '#FFFFFF';
  }
  
  document.body.style.backgroundColor = bg;
  document.body.style.color = color;
  document.documentElement.style.backgroundColor = bg;
}, [isDarkTheme]);

  return (
    <div ref={wrapperRef} className="wrapper">
      {!isAuthPage && (
        <Header 
          toggleMenu={() => setIsUserMenuOpen(!isUserMenuOpen)} 
          isOpen={isUserMenuOpen} 
        />
      )}
      <AppRoutes />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <TaskProvider>
          <GlobalStyle />
          <AppContent />
        </TaskProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;