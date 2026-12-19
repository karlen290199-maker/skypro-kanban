import styled, { keyframes } from 'styled-components';
import Column from '../Column/Column';
import { useTasks } from '../../context/TaskContext';
import { MainBlock, MainBlockInner, MainContent } from './Main.styled';

const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const Loader = styled.div`
  border: 4px solid #f3f3f3;
  border-top: 4px solid #565EEF;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  animation: ${spin} 1s linear infinite;
  margin: 50px auto;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 50px;
  font-size: 20px;
  color: #94A6BE;
`;

function Main() {
  const { tasks, isLoading, error } = useTasks();
  const statuses = ['Без статуса', 'Нужно сделать', 'В работе', 'Тестирование', 'Готово'];

  if (error) {
    return <EmptyState style={{ color: '#FF0000' }}>{error}</EmptyState>;
  }

  return (
    <MainBlock>
      <div className="container">
        <MainBlockInner>
          {isLoading ? (
            <Loader />
          ) : tasks.length === 0 ? (
            <EmptyState>Новых задач нет</EmptyState>
          ) : (
            <MainContent>
              {statuses.map((status) => (
                <Column
                  key={status}
                  title={status}
                  cards={tasks.filter((task) => task.status === status)}
                />
              ))}
            </MainContent>
          )}
        </MainBlockInner>
      </div>
    </MainBlock>
  );
}

export default Main;