import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { loginUser } from '../services/api';
import styled from 'styled-components';

const AuthContainer = styled.div` display: flex; justify-content: center; align-items: center; min-height: 100vh; background-color: #EAEEF6; `;
const AuthForm = styled.div` background: #FFFFFF; padding: 40px; border-radius: 10px; box-shadow: 0px 10px 39px rgba(26, 56, 101, 0.21); width: 100%; max-width: 370px; display: flex; flex-direction: column; gap: 20px; `;
const AuthTitle = styled.h2` text-align: center; font-size: 24px; color: #000; margin-bottom: 10px; `;
const AuthInput = styled.input` width: 100%; padding: 14px; background: transparent; border: 0.7px solid rgba(148, 166, 190, 0.4); border-radius: 8px; font-size: 14px; outline: none; &::placeholder { color: #94A6BE; } `;
const AuthButton = styled.button` width: 100%; height: 40px; background-color: #565EEF; border-radius: 4px; border: none; color: #FFFFFF; font-size: 14px; font-weight: 500; cursor: pointer; &:hover { background-color: #33399b; } `;
const ErrorText = styled.p` color: #FF0000; font-size: 14px; text-align: center; margin: 0; `;
const AuthLink = styled(Link)` text-align: center; font-size: 14px; color: #565EEF; text-decoration: none; &:hover { text-decoration: underline; } `;

function SignInPage({ setIsAuth }) {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      const data = await loginUser('admin', 'admin'); 
      localStorage.setItem('token', data.token);
      
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const foundUser = users.find((u) => u.login === login && u.password === password);
      
      if (foundUser) {
        localStorage.setItem('user', foundUser.login);
        localStorage.setItem('userName', foundUser.name);
        localStorage.setItem('userEmail', foundUser.login + '@mail.com');
      } else {
        localStorage.setItem('user', 'admin');
        localStorage.setItem('userName', 'Админ');
        localStorage.setItem('userEmail', 'admin@mail.com');
      }

      setIsAuth(true);
      navigate('/');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <AuthContainer>
      <AuthForm>
        <AuthTitle>Вход</AuthTitle>
        {error && <ErrorText>{error}</ErrorText>}
        
        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <AuthInput type="text" placeholder="Логин" value={login} onChange={(e) => setLogin(e.target.value)} required />
          <AuthInput type="password" placeholder="Пароль" value={password} onChange={(e) => setPassword(e.target.value)} required />
          <AuthButton type="submit">Войти</AuthButton>
        </form>

        <AuthLink to="/signup">Нет аккаунта? Зарегистрироваться</AuthLink>
      </AuthForm>
    </AuthContainer>
  );
}

export default SignInPage;