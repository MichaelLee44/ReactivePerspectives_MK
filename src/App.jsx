import './App.css';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './pages/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Specials from './pages/Specials'

export default function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path = "/" element = {<Layout/>}>
            <Route index element = {<Home/>}/>
            <Route path = "about" element = {<About/>}/>
            <Route path = "specials" element = {<Specials/>}/>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}
