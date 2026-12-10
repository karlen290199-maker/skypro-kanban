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

function Header({ toggleMenu, isOpen }) {
  return (
    <HeaderBlock>
      <div className="container">
        <HeaderContainer>
          <HeaderLogo className="_show _light">
            <Link to="/">
              <img src="/images/logo.png" alt="logo" />
            </Link>
          </HeaderLogo>
          <HeaderLogo className="_dark">
            <Link to="/">
              <img src="/images/logo_dark.png" alt="logo" />
            </Link>
          </HeaderLogo>
          <HeaderNav>
            <HeaderBtnMainNew id="btnMainNew">
              <Link to="/new-task">Создать новую задачу</Link>
            </HeaderBtnMainNew>

            <HeaderUser onClick={toggleMenu}>
              {localStorage.getItem('userName') || 'Ivan Ivanov'}
            </HeaderUser>

            <PopUser isOpen={isOpen} />
          </HeaderNav>
        </HeaderContainer>
      </div>
    </HeaderBlock>
  );
}

export default Header;