import { useState, useEffect } from 'react';
import Column from '../Column/Column';
import { fetchTasks } from '../../services/api';
import { MainBlock, MainBlockInner, MainContent } from './Main.styled';

function Main() {
  const [isLoading, setIsLoading] = useState(true);
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const init = async () => {
      try {
        const data = await fetchTasks();
        setTasks(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    init();
  }, []);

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