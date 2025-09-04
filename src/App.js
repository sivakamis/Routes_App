
import { Link, Route, Routes } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import Courses from './pages/Courses';
import Search from './components/Search';
import List from './components/List';


function App() {
  return (
    <div className="App">
      <nav>
        <Link style={{padding:"8px"}} to='/'>Home</Link>
       <Link style={{padding:"8px"}} to='/Courses'>Courses</Link>

      </nav>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/courses' element={<Courses/>} >
        <Route path='search' element={<Search/>} />
        <Route path='list' element={<List/>} />
        </Route>
        <Route path='*' element={<div>No page Found~</div>} />
      </Routes>
    </div>
  );
}

export default App;
