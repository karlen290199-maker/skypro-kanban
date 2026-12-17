import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { fetchTaskById } from '../../services/api';
import { useTasks } from '../../context/TaskContext';
import Calendar from '../Calendar/Calendar';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function PopBrowse({ isEditMode = false }) {
  const navigate = useNavigate();
  const { id } = useParams();
  const { editTask, removeTask } = useTasks();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('Без статуса');
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadTask = async () => {
      try {
        const task = await fetchTaskById(id);
        setTitle(task.title);
        setDescription(task.description || '');
        setStatus(task.status);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    if (id) loadTask();
  }, [id]);

  const handleClose = () => navigate('/');

  const handleDelete = async () => {
    if (window.confirm('Вы уверены, что хотите удалить задачу?')) {
      try {
        await removeTask(id);
        toast.success('Задача удалена');
        navigate('/');
      } catch (error) {
        setError(error.message);
        toast.error(error.message);
      }
    }
  };

  const handleSave = async (e) => {
    if (e) e.preventDefault();
    setError(null);

    if (!title.trim() || !description.trim()) {
      setError('Заполните все поля');
      return;
    }

    try {
      await editTask(id, {
        title: title.trim(),
        description: description.trim(),
        status: status,
        topic: 'Web Design',
        date: new Date().toISOString(),
      });
      toast.success('Задача обновлена');
      navigate('/');
    } catch (error) {
      setError(error.message);
      toast.error(error.message);
    }
  };

  const handleEdit = () => {
    navigate(`/edit-task/${id}`);
  };

  if (isLoading) return <div style={{ padding: '50px', textAlign: 'center' }}>Загрузка задачи...</div>;

  return (
    <div className="pop-browse" id="popBrowse" style={{ display: 'block', position: 'fixed', top: 0, left: 0, zIndex: 10 }}>
      <div className="pop-browse__container" style={{ background: 'rgba(0, 0, 0, 0.4)' }}>
        <div className="pop-browse__block">
          <div className="pop-browse__content">
            {error && <p style={{ color: 'red', marginBottom: '10px' }}>{error}</p>}
            <div className="pop-browse__top-block">
              <input
                className="pop-browse__ttl"
                style={{
                  border: isEditMode ? '1px solid #94A6BE' : 'none',
                  background: 'transparent',
                  fontSize: '20px',
                  fontWeight: '600',
                  width: '100%',
                  outline: 'none',
                }}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                readOnly={!isEditMode}
              />
            </div>
            <div className="pop-browse__status status">
              <p className="status__p subttl">Статус</p>
              <div className="status__themes">
                {['Без статуса', 'Нужно сделать', 'В работе', 'Тестирование', 'Готово'].map((s) => (
                  <div
                    key={s}
                    className={`status__theme ${status === s ? '_gray' : ''}`}
                    onClick={() => isEditMode && setStatus(s)}
                    style={{ cursor: isEditMode ? 'pointer' : 'default' }}
                  >
                    <p className={status === s ? '_gray' : ''}>{s}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="pop-browse__wrap">
              <form className="pop-browse__form form-browse" id="formBrowseCard" action="#">
                <div className="form-browse__block">
                  <label htmlFor="textArea01" className="subttl">Описание задачи</label>
                  <textarea
                    className="form-browse__area"
                    id="textArea01"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    readOnly={!isEditMode}
                    placeholder="Введите описание задачи..."
                  ></textarea>
                </div>
              </form>
              <Calendar />
            </div>
            <div className="theme-down__categories theme-down">
              <p className="categories__p subttl">Категория</p>
              <div className="categories__themes">
                <div className="categories__theme _orange _active-category">
                  <p className="_orange">Web Design</p>
                </div>
              </div>
            </div>
            <div className="pop-browse__btn-browse ">
              <div className="btn-group">
                <button
                  className="btn-browse__edit _btn-bor _hover03"
                  onClick={(e) => (isEditMode ? handleSave(e) : handleEdit())}
                >
                  {isEditMode ? 'Сохранить' : 'Редактировать задачу'}
                </button>
                <button className="btn-browse__delete _btn-bor _hover03" onClick={handleDelete}>Удалить задачу</button>
              </div>
              <button className="btn-browse__close _btn-bg _hover01" onClick={handleClose}>Закрыть</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PopBrowse;