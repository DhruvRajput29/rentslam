import './App.css';
import Navbar from './Layout/Navbar';
import Footer from './Layout/Footer';

import { BrowserRouter, Route, Routes } from 'react-router-dom';
import HomePage from './Pages/Homepage';
import HowitworksPage from './Pages/HowitworksPage';
import Scrolltotop from './Components/Scrolltotop';
import PricingPage from './Pages/PricingPage';

function App() {
    return (
        <>
        <BrowserRouter>
            <Scrolltotop/>
            <Navbar />
            <Routes>
                <Route path='/' element={<HomePage/>} />
                <Route path='/how-it-works' element={<HowitworksPage/>} />
                <Route path='/how-it-works' element={<HowitworksPage/>} />
                <Route path='/pricing' element={<PricingPage/>} />
            </Routes>
            <Footer/>
        </BrowserRouter>

            
        </>
    );
}

export default App;