import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import styled from 'styled-components';

const AuthContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: ${({ theme }) => theme.body};
  transition: background-color 0.3s;
`;

const AuthForm = styled.div`
  background: ${({ theme }) => theme.modalBg};
  color: ${({ theme }) => theme.text};
  padding: 40px;
  border-radius: 10px;
  box-shadow: 0px 10px 39px rgba(26, 56, 101, 0.21);
  width: 100%;
  max-width: 370px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  transition: background-color 0.3s, color 0.3s;
`;

const AuthTitle = styled.h2`
  text-align: center;
  font-size: 24px;
  color: ${({ theme }) => theme.text};
  margin-bottom: 10px;
`;

const AuthInput = styled.input`
  width: 100%;
  padding: 14px;
  background: ${({ theme }) => theme.inputBg};
  color: ${({ theme }) => theme.text};
  border: 0.7px solid ${({ theme }) => theme.inputBorder};
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  transition: background-color 0.3s, color 0.3s, border-color 0.3s;

  &::placeholder {
    color: #94A6BE;
  }
`;

const AuthButton = styled.button`
  width: 100%;
  height: 40px;
  background-color: ${({ theme }) => theme.button};
  border-radius: 4px;
  border: none;
  color: #FFFFFF;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  &:hover {
    background-color: ${({ theme }) => theme.buttonHover};
  }
`;

const ErrorText = styled.p`
  color: #FF0000;
  font-size: 14px;
  text-align: center;
  margin: 0;
`;

const AuthLink = styled(Link)`
  text-align: center;
  font-size: 14px;
  color: ${({ theme }) => theme.button};
  text-decoration: none;
  &:hover {
    text-decoration: underline;
  }
`;

function SignUpPage() {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState(null);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await register(login, password, name);
      navigate('/signin');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <AuthContainer>
      <AuthForm>
        <AuthTitle>Регистрация</AuthTitle>
        {error && <ErrorText>{error}</ErrorText>}
        <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <AuthInput
            type="text"
            placeholder="Имя"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <AuthInput
            type="text"
            placeholder="Логин"
            value={login}
            onChange={(e) => setLogin(e.target.value)}
            required
          />
          <AuthInput
            type="password"
            placeholder="Пароль"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <AuthButton type="submit">Зарегистрироваться</AuthButton>
        </form>
        <AuthLink to="/signin">Уже есть аккаунт? Войти</AuthLink>
      </AuthForm>
    </AuthContainer>
  );
}

export default SignUpPage;