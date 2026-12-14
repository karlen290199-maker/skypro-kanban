import { Link } from 'react-router-dom';
import PopUser from '../PopUser/PopUser';
import {
  HeaderBlock,
  HeaderContainer,
  HeaderLogo,
  HeaderNav,
  HeaderBtnMainNew,
  HeaderUser
} from './Header.styled';
import { useAuth } from '../../context/AuthContext';

function Header({ toggleMenu, isOpen }) {
  const { user, isDarkTheme } = useAuth();
  const userName = user?.name || 'Пользователь';

  return (
    <HeaderBlock>
      <div className="container">
        <HeaderContainer>
          {/* Светлый логотип (для светлой темы) */}
          <HeaderLogo style={{ display: isDarkTheme ? 'none' : 'block' }}>
            <Link to="/">
              <img src="/images/logo.png" alt="logo" />
            </Link>
          </HeaderLogo>
          
          {/* Тёмный логотип (для тёмной темы) */}
          <HeaderLogo style={{ display: isDarkTheme ? 'block' : 'none' }}>
            <Link to="/">
              <img src="/images/logo_dark.png" alt="logo" />
            </Link>
          </HeaderLogo>
          
          <HeaderNav>
            <HeaderBtnMainNew id="btnMainNew">
              <Link to="/new-task">Создать новую задачу</Link>
            </HeaderBtnMainNew>

            <HeaderUser onClick={toggleMenu}>
              {userName}
            </HeaderUser>

            <PopUser isOpen={isOpen} />
          </HeaderNav>
        </HeaderContainer>
      </div>
    </HeaderBlock>
  );
}

export default Header;