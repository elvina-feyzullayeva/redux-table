import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import AddProduct from './pages/AddProduct';

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about/:id' element={<About />} />
        <Route path='/product/:id?' element={<AddProduct />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
