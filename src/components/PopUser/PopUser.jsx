import { useNavigate } from 'react-router-dom';
import { HeaderPopUserSet } from '../Header/Header.styled';
import { useAuth } from '../../context/AuthContext';
import styled from 'styled-components';

const LogoutButton = styled.button`
  width: 72px;
  height: 30px;
  background: transparent;
  color: #565EEF;
  border-radius: 4px;
  border: 1px solid #565EEF;
  cursor: pointer;
  margin: 0 auto;
  display: block;

  &:hover {
    background-color: #33399b;
    color: #FFFFFF;
  }
`;

function PopUser({ isOpen }) {
  const navigate = useNavigate();
  const { user, logout, isDarkTheme, toggleTheme } = useAuth();
  const userName = user?.name || 'Пользователь';
  const userEmail = user?.login ? `${user.login}@mail.com` : 'user@mail.com';

  const handleLogoutClick = () => {
    logout();
    navigate('/signin');
  };

  return (
    <HeaderPopUserSet $isOpen={isOpen}>
      <p className="pop-user-set__name">{userName}</p>
      <p className="pop-user-set__mail">{userEmail}</p>
      <div className="pop-user-set__theme">
        <p>Темная тема</p>
        <input 
          type="checkbox" 
          className="checkbox" 
          name="checkbox" 
          checked={isDarkTheme}
          onChange={toggleTheme}
        />
      </div>
      <LogoutButton type="button" onClick={handleLogoutClick}>
        Выйти
      </LogoutButton>
    </HeaderPopUserSet>
  );
}

export default PopUser;