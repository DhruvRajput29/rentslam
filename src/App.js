import './App.css';
import Navbar from './Layout/Navbar';
import Footer from './Layout/Footer';

import { BrowserRouter, Route, Routes } from 'react-router-dom';
import HomePage from './Pages/Homepage';
import HowitworksPage from './Pages/HowitworksPage';
import Scrolltotop from './Components/Scrolltotop';
import PricingPage from './Pages/PricingPage';
import AboutPage from './Pages/AboutPage';
import RealestateagentsPage from './Pages/RealestateagentsPage';
import RealestateagentPage from './Pages/RealestateagentPage';
import RentoutyourplacePage from './Pages/RentoutyourplacePage';
import KnowledgebasePage from './Pages/KnowledgebasePage';

function App() {
    return (
        <>
        <BrowserRouter>
            <Scrolltotop/>
            <Navbar />
            <Routes>
                <Route path='/' element={<HomePage/>} />
                <Route path='/how-it-works' element={<HowitworksPage/>} />
                <Route path='/pricing' element={<PricingPage/>} />
                <Route path='/real-estate-agents' element={<RealestateagentsPage/>} />
                <Route path='/about-us' element={<AboutPage/>} />
                <Route path='/real-estate-agent' element={<RealestateagentPage/>} />
                <Route path='/rent-out-your-place' element={<RentoutyourplacePage/>} />
                <Route path='/knowledgebase' element={<KnowledgebasePage/>} />

            </Routes>
            <Footer/>
        </BrowserRouter>

            
        </>
    );
}

export default App;