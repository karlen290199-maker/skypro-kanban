import { useNavigate } from 'react-router-dom';
import { HeaderPopUserSet } from '../Header/Header.styled';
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
  const userName = localStorage.getItem('userName') || 'Ivan Ivanov';
  const userEmail = localStorage.getItem('userEmail') || 'ivan.ivanov@gmail.com';

  const handleLogoutClick = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    localStorage.removeItem('userName');
    localStorage.removeItem('userEmail');
    navigate('/exit'); 
  };

  return (
    <HeaderPopUserSet $isOpen={isOpen}>
      <p className="pop-user-set__name">{userName}</p>
      <p className="pop-user-set__mail">{userEmail}</p>
      <div className="pop-user-set__theme">
        <p>Темная тема</p>
        <input type="checkbox" className="checkbox" name="checkbox" />
      </div>
      <LogoutButton type="button" onClick={handleLogoutClick}>
        Выйти
      </LogoutButton>
    </HeaderPopUserSet>
  );
}

export default PopUser;