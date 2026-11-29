import { Outlet } from 'react-router-dom';
import Main from '../components/Main/Main';

function MainPage() {
  return (
    <>
      <Main />
      <Outlet /> 
    </>
  );
}

export default MainPage;