import styled from 'styled-components';

export const MainBlock = styled.main`
  width: 100%;
  background-color: ${({ theme }) => theme.main};
`;

export const MainBlockInner = styled.div`
  width: 100%;
  margin: 0 auto;
  padding: 25px 0 49px;
`;

export const MainContent = styled.div`
  width: 100%;
  display: flex;
`;