import { useState } from 'react';
import { BrowserRouter, useLocation } from 'react-router-dom';
import { GlobalStyle } from './GlobalStyle';
import Header from './components/Header/Header';
import AppRoutes from './AppRoutes';

function AppContent() {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isAuth, setIsAuth] = useState(!!localStorage.getItem('user'));
  const location = useLocation();

  const isAuthPage = location.pathname === '/signin' || location.pathname === '/signup';

  return (
    <div className="wrapper">
      {!isAuthPage && (
        <Header 
          toggleMenu={() => setIsUserMenuOpen(!isUserMenuOpen)} 
          isOpen={isUserMenuOpen} 
        />
      )}
      <AppRoutes isAuth={isAuth} setIsAuth={setIsAuth} />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <GlobalStyle />
      <AppContent />
    </BrowserRouter>
  );
}

export default App;