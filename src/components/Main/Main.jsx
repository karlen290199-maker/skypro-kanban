import Column from '../Column/Column';
import { useTasks } from '../../context/TaskContext';
import { MainBlock, MainBlockInner, MainContent } from './Main.styled';

function Main() {
  const { tasks, isLoading, error } = useTasks();
  const statuses = ["Без статуса", "Нужно сделать", "В работе", "Тестирование", "Готово"];

  if (error) return <div style={{ padding: '50px', color: 'red' }}>{error}</div>;

  return (
    <MainBlock>
      <div className="container">
        <MainBlockInner>
          {isLoading ? (
            <div style={{ padding: '50px', textAlign: 'center' }}>Загрузка...</div>
          ) : (
            <MainContent>
              {statuses.map(status => (
                <Column 
                  key={status}
                  title={status} 
                  cards={tasks.filter(task => task.status === status)} 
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