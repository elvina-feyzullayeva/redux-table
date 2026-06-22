import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './pages/Home/Home';
import About from './pages/About/About';
import AddProduct from './pages/AddEditProduct/AddProduct';
import Navbar from './components/Header';

function App() {

  return (
    <BrowserRouter>
    <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about/:id' element={<About />} />
        <Route path='/product/:id?' element={<AddProduct />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
