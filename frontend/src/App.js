import {Routes, Route , Navigate} from 'react-router-dom';
// import logo from './logo.svg';
import './App.css';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import Home from './pages/Home';


function App() {
  return (
    <div className="App">
      <Routes>
        
        <Route path='/' element ={<Navigate to ="/login"/>} />
        <Route path='/login' element ={<Login/>} />
        <Route path='/signUp' element ={<SignUp/>} />
        <Route path='/home' element ={<Home/>} />


      </Routes>
    </div>
  );
}

export default App;
