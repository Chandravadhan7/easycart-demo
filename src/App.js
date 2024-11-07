import logo from './logo.svg';
import './App.css';
import {Routes,Route} from "react-router-dom"
import Home from './pages/home';
import Cart from './pages/cart';
import Header from './components/header/header';
import Details from './pages/details';
import Wishlist from './pages/wishlist';

function App() {
  return (
    <div className="App">
      <Header/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/cart' element={<Cart/>}/>
        <Route path='/product/:id' element={<Details/>}/>
        <Route path='/wishlist' element={<Wishlist/>}/>
      </Routes>
    </div>
  );
}

export default App;
