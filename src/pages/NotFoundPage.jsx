import { Link } from 'react-router-dom';
import styled from 'styled-components';

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background-color: #EAEEF6;
  color: #000;
  text-align: center;
`;

const Title = styled.h1`
  font-size: 72px;
  margin: 0;
  color: #565EEF;
`;

const Text = styled.p`
  font-size: 20px;
  color: #94A6BE;
`;

const LinkStyled = styled(Link)`
  margin-top: 20px;
  padding: 10px 20px;
  background-color: #565EEF;
  color: #fff;
  border-radius: 4px;
  text-decoration: none;
  &:hover {
    background-color: #33399b;
  }
`;

function NotFoundPage() {
  return (
    <Container>
      <Title>404</Title>
      <Text>Страница не найдена</Text>
      <Text>Возможно, она была удалена или вы ошиблись адресом.</Text>
      <LinkStyled to="/">На главную</LinkStyled>
    </Container>
  );
}

export default NotFoundPage;