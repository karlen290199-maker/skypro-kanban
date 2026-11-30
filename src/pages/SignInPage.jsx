import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';

const AuthContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: #EAEEF6;
`;

const AuthForm = styled.form`
  background: #FFFFFF;
  padding: 40px;
  border-radius: 10px;
  box-shadow: 0px 10px 39px rgba(26, 56, 101, 0.21);
  width: 100%;
  max-width: 370px;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const AuthTitle = styled.h2`
  text-align: center;
  font-size: 24px;
  color: #000;
  margin-bottom: 10px;
`;

const AuthInput = styled.input`
  width: 100%;
  padding: 14px;
  background: transparent;
  border: 0.7px solid rgba(148, 166, 190, 0.4);
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  
  &::placeholder {
    color: #94A6BE;
  }
`;

const AuthButton = styled.button`
  width: 100%;
  height: 40px;
  background-color: #565EEF;
  border-radius: 4px;
  border: none;
  color: #FFFFFF;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  
  &:hover {
    background-color: #33399b;
  }
`;

function SignInPage({ setIsAuth }) {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault(); 
    localStorage.setItem('user', login);
    setIsAuth(true); 
    navigate('/'); 
  };

  return (
    <AuthContainer>
      <AuthForm onSubmit={handleLogin}>
        <AuthTitle>Вход</AuthTitle>
        <AuthInput type="text" placeholder="Логин" value={login} onChange={(e) => setLogin(e.target.value)} required />
        <AuthInput type="password" placeholder="Пароль" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <AuthButton type="submit">Войти</AuthButton>
      </AuthForm>
    </AuthContainer>
  );
}

export default SignInPage;