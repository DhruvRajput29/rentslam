import './App.css';
import Navbar from './Layout/Navbar';
import Footer from './Layout/Footer';

import { BrowserRouter, Route, Routes } from 'react-router-dom';
import HomePage from './Pages/Homepage';
import HowitworksPage from './Pages/HowitworksPage';

function App() {
    return (
        <>
        <BrowserRouter>
            <Navbar />
            <Routes>
                <Route path='/' element={<HomePage/>} />
                <Route path='/how-it-works' element={<HowitworksPage/>} />
            </Routes>
            <Footer/>
        </BrowserRouter>

            
        </>
    );
}

export default App;