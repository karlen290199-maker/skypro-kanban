import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Calendar from '../Calendar/Calendar';
import { useTasks } from '../../context/TaskContext';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function PopNewCard() {
  const navigate = useNavigate();
  const { addTask } = useTasks();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [topic, setTopic] = useState('Web Design');
  const [selectedDate, setSelectedDate] = useState(null); 
  const [error, setError] = useState(null);

  const handleClose = () => navigate('/');

  const handleCreate = async (e) => {
    e.preventDefault();
    setError(null);

    if (!title.trim() || !description.trim()) {
      setError('Заполните все поля');
      return;
    }

    try {
      await addTask({
        title: title.trim(),
        description: description.trim(),
        topic: topic,
        status: 'Без статуса',
        date: selectedDate || new Date().toISOString(), 
      });
      toast.success('Задача создана');
      navigate('/');
    } catch (err) {
      setError(err.message);
      toast.error(err.message);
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
                  <input className="form-new__input" type="text" id="formTitle" placeholder="Введите название задачи..." value={title} onChange={(e) => setTitle(e.target.value)} autoFocus />
                </div>
                <div className="form-new__block">
                  <label htmlFor="textArea" className="subttl">Описание задачи</label>
                  <textarea className="form-new__area" id="textArea" placeholder="Введите описание задачи..." value={description} onChange={(e) => setDescription(e.target.value)}></textarea>
                </div>
              </form>
              <Calendar onSelectDate={setSelectedDate} /> {/* <-- передаём функцию */}
            </div>

            <div className="pop-new-card__categories categories">
              <p className="categories__p subttl">Категория</p>
              <div className="categories__themes">
                {['Web Design', 'Research', 'Copywriting'].map((t) => {
                  let colorClass = '_orange';
                  if (t === 'Research') colorClass = '_green';
                  if (t === 'Copywriting') colorClass = '_purple';

                  return (
                    <div
                      key={t}
                      className={`categories__theme ${colorClass} ${topic === t ? '_active-category' : ''}`}
                      onClick={() => setTopic(t)}
                      style={{
                        cursor: 'pointer',
                        opacity: topic === t ? 1 : 0.4,
                      }}
                    >
                      <p className={colorClass}>{t}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <button type="submit" form="formNewCard" className="form-new__create _hover01" id="btnCreate">
              Создать задачу
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PopNewCard;