import './App.css';
import { Home } from './pages/Home';
import { BrowserRouter,Route,Routes } from 'react-router-dom';
import Pokeinfo from './pages/Pokeinfo';


function App() {
  return(
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home/>}/>
       <Route path='/pokemon/:id' element={<Pokeinfo/>}/>
    </Routes>
    </BrowserRouter>
  
  )
  }

export default App;