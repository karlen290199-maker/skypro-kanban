import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';

const PopExitContainer = styled.div`
  display: block;
  width: 100%;
  height: 100%;
  min-width: 320px;
  min-height: 100vh;
  position: relative; /* Изменили на relative для страницы */
  top: 0;
  left: 0;
  z-index: 5;
`;

const ExitButtonYes = styled.button`
  width: 153px;
  height: 30px;
  background-color: #565EEF;
  border-radius: 4px;
  border: none;
  outline: none;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  line-height: 21px;
  font-weight: 500;
  letter-spacing: -0.14px;
  color: #FFFFFF;
  margin-right: 10px;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background-color: #33399b;
  }
`;

const ExitButtonNo = styled.button`
  width: 153px;
  height: 30px;
  background-color: transparent;
  border-radius: 4px;
  border: 0.7px solid #565EEF;
  outline: none;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  line-height: 21px;
  font-weight: 500;
  letter-spacing: -0.14px;
  color: #565EEF;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background-color: #33399b;
    color: #FFFFFF; /* При наведении текст станет белым, как и задумано */
  }
`;

function ExitPage() {
  const navigate = useNavigate();

  const handleExit = () => {
    localStorage.removeItem('user');
    navigate('/signin');
  };

  const handleCancel = () => {
    navigate('/');
  };

  return (
    <PopExitContainer id="popExit" style={{ position: 'fixed', top: 0, left: 0, zIndex: 10 }}>
      <div className="pop-exit__container">
        <div className="pop-exit__block">
          <div className="pop-exit__ttl">
            <h2>Выйти из аккаунта?</h2>
          </div>
          <form className="pop-exit__form" id="formExit" action="#">
            <div className="pop-exit__form-group">
              <ExitButtonYes type="button" onClick={handleExit}>
                Да, выйти
              </ExitButtonYes>
              <ExitButtonNo type="button" onClick={handleCancel}>
                Нет, остаться
              </ExitButtonNo>
            </div>
          </form>
        </div>
      </div>
    </PopExitContainer>
  );
}

export default ExitPage;