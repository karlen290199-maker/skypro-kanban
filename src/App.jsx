import { useState } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { GlobalStyle } from './GlobalStyle';
import Header from './components/Header/Header';
import AppRoutes from './AppRoutes';

function App() {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isAuth, setIsAuth] = useState(!!localStorage.getItem('user'));

  return (
    <BrowserRouter>
      <GlobalStyle />
      <div className="wrapper">
        <Header 
          toggleMenu={() => setIsUserMenuOpen(!isUserMenuOpen)} 
          isOpen={isUserMenuOpen} 
          setIsAuth={setIsAuth}
        />
        <AppRoutes isAuth={isAuth} setIsAuth={setIsAuth} />
      </div>
    </BrowserRouter>
  );
}

export default App;