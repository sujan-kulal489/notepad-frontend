import { ToastProvider } from './Pages/DisplayMessage/ToastProvider.jsx';
import { HomePage } from './Pages/HomePage/HomePage.jsx';
import {RegisterPage} from './Pages/RegisterPage/RegisterPage';
import { LoginPage } from './Pages/LoginPage/LoginPage.jsx';
import { PageNotFound } from './Pages/NotFound/NotFound.jsx';
import { Dashboard } from './Pages/Dashboard/Dashboard.jsx';
import { CreateNote } from './Pages/CreateNote/CreateNote.jsx';
import {Routes , Route} from 'react-router-dom';
import { EditNote } from './Pages/Edit-Note/EditNote.jsx';
import './App.css'

function App() {
  return (
    <>
      <ToastProvider/>
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/registerPage' element={<RegisterPage />} />
        <Route path='/loginPage' element={<LoginPage />} caseSensitive />
        <Route path='/dashboard' element={<Dashboard />} />
        <Route path='/createnote' element={<CreateNote />} />
        <Route path='/editNote/:id' element={<EditNote />} />

        <Route path='*' element={<PageNotFound />} />
      </Routes>
    </>
  );
}

export default App
