import Card from '../Card/Card';
import { MainColumn, ColumnTitle, Cards } from './Column.styled';

function Column({ title, cards, onTaskChange }) {
  return (
    <MainColumn>
      <ColumnTitle>
        <p>{title}</p>
      </ColumnTitle>
      <Cards>
        {cards.map(card => (
          <Card 
            key={card._id} 
            id={card._id}
            topic={card.topic} 
            title={card.title} 
            date={card.date} 
            onTaskChange={onTaskChange} 
          />
        ))}
      </Cards>
    </MainColumn>
  );
}

export default Column;