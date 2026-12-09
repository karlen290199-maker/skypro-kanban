import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Calendar from '../Calendar/Calendar';
import { createTask } from '../../services/api';

function PopNewCard() {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState(null);

  const handleClose = () => navigate('/');

  const handleCreate = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await createTask({
        title: title || 'Новая задача',
        description: description.trim() || 'Подробное описание задачи',
        topic: 'Web Design', 
        status: 'Без статуса',
        date: new Date().toISOString()
      });
      navigate('/');
      window.location.reload(); 
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="pop-new-card" id="popNewCard" style={{ display: 'block', position: 'fixed', top: 0, left: 0, zIndex: 10 }}>
      <div className="pop-new-card__container" style={{ background: 'rgba(0, 0, 0, 0.4)' }}>
        <div className="pop-new-card__block">
          <div className="pop-new-card__content">
            <h3 className="pop-new-card__ttl">Создание задачи</h3>
            <button className="pop-new-card__close" onClick={handleClose} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '20px' }}>&#10006;</button>
            
            {error && <p style={{ color: 'red', marginBottom: '10px' }}>{error}</p>}

            <div className="pop-new-card__wrap">
              <form className="pop-new-card__form form-new" id="formNewCard" onSubmit={handleCreate}>
                <div className="form-new__block">
                  <label htmlFor="formTitle" className="subttl">Название задачи</label>
                  <input 
                    className="form-new__input" 
                    type="text" 
                    id="formTitle" 
                    placeholder="Введите название задачи..." 
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    autoFocus 
                  />
                </div>
                <div className="form-new__block">
                  <label htmlFor="textArea" className="subttl">Описание задачи</label>
                  <textarea 
                    className="form-new__area" 
                    id="textArea" 
                    placeholder="Введите описание задачи..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  ></textarea>
                </div>
                <button type="submit" className="form-new__create _hover01" id="btnCreate">Создать задачу</button>
              </form>
              <Calendar />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PopNewCard;