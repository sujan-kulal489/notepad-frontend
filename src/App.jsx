import { HomePage } from './Pages/HomePage/HomePage.jsx';
import {RegisterPage} from './Pages/RegisterPage/RegisterPage';
import { LoginPage } from './Pages/LoginPage/LoginPage.jsx';
import { PageNotFound } from './Pages/NotFound/NotFound.jsx';
import {Routes , Route} from 'react-router-dom';
import './App.css'

function App() {
  return (
    <Routes>
      <Route path='/' element={<HomePage />} />
      <Route path='/registerPage' element={<RegisterPage />} />
      <Route path='/loginPage' element={<LoginPage />} caseSensitive />

      <Route path='*' element={<PageNotFound />} />
    </Routes>
  );
}

export default App
