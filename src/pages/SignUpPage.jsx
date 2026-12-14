import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import styled from 'styled-components';

const AuthContainer = styled.div` display: flex; justify-content: center; align-items: center; min-height: 100vh; background-color: #EAEEF6; `;
const AuthForm = styled.div` background: #FFFFFF; padding: 40px; border-radius: 10px; box-shadow: 0px 10px 39px rgba(26, 56, 101, 0.21); width: 100%; max-width: 370px; display: flex; flex-direction: column; gap: 20px; `;
const AuthTitle = styled.h2` text-align: center; font-size: 24px; color: #000; margin-bottom: 10px; `;
const AuthInput = styled.input` width: 100%; padding: 14px; background: transparent; border: 0.7px solid rgba(148, 166, 190, 0.4); border-radius: 8px; font-size: 14px; outline: none; &::placeholder { color: #94A6BE; } `;
const AuthButton = styled.button` width: 100%; height: 40px; background-color: #565EEF; border-radius: 4px; border: none; color: #FFFFFF; font-size: 14px; font-weight: 500; cursor: pointer; &:hover { background-color: #33399b; } `;
const ErrorText = styled.p` color: #FF0000; font-size: 14px; text-align: center; margin: 0; `;
const AuthLink = styled(Link)` text-align: center; font-size: 14px; color: #565EEF; text-decoration: none; &:hover { text-decoration: underline; } `;

function SignUpPage() {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    setError(null);

    const users = JSON.parse(localStorage.getItem('users') || '[]');

    if (users.some((u) => u.login === login)) {
      setError('Пользователь с таким логином уже существует');
      return;
    }

    const newUser = { login, password, name };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    localStorage.setItem('userName', name);
    localStorage.setItem('userEmail', login + '@mail.com'); 

    navigate('/signin');
  };

  return (
    <AuthContainer>
      <AuthForm>
        <AuthTitle>Регистрация</AuthTitle>
        {error && <ErrorText>{error}</ErrorText>}
        
        <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <AuthInput type="text" placeholder="Имя" value={name} onChange={(e) => setName(e.target.value)} required />
          <AuthInput type="text" placeholder="Логин (почта)" value={login} onChange={(e) => setLogin(e.target.value)} required />
          <AuthInput type="password" placeholder="Пароль" value={password} onChange={(e) => setPassword(e.target.value)} required />
          <AuthButton type="submit">Зарегистрироваться</AuthButton>
        </form>

        <AuthLink to="/signin">Уже есть аккаунт? Войти</AuthLink>
      </AuthForm>
    </AuthContainer>
  );
}

export default SignUpPage;