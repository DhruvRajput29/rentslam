
import './App.css';


import Navbar from './Layout/Navbar';
import Footer from './Layout/Footer';

import { Route, Routes } from 'react-router-dom';

import HomePage from './Pages/HomePage.jsx';
import HowitworksPage from './Pages/HowItWorksPage.jsx';
import Scrolltotop from './Components/ScrollToTop.jsx';
import PricingPage from './Pages/PricingPage';
import AboutPage from './Pages/AboutPage';
import RealestateagentsPage from './Pages/RealEstateAgentsPage.jsx';
import RealestateagentPage from './Pages/RealEstateAgentPage.jsx';
import RentoutyourplacePage from './Pages/RentOutYourPlacePage.jsx';
import KnowledgebasePage from './Pages/KnowledgeBasePage.jsx';
import ArticlePage from './Pages/ArticlePage';
import FaqPage from './Pages/FaqPage';
import ContactPage from './Pages/ContactPage';
import CityoverviewPage from './Pages/CityOverviewPage.jsx';
import TestimonalsPage from './Pages/TestimonialsPage.jsx';
import CityPage from './Pages/CityPage';

function App() {
    return (
        <>
            <Scrolltotop />

            <Navbar />

            <Routes>
                <Route path='/' element={<HomePage />} />
                <Route path='/how-it-works' element={<HowitworksPage />} />
                <Route path='/pricing' element={<PricingPage />} />
                <Route path='/real-estate-agents' element={<RealestateagentsPage />} />
                <Route path='/about-us' element={<AboutPage />} />
                <Route path='/real-estate-agent' element={<RealestateagentPage />} />
                <Route path='/rent-out-your-place' element={<RentoutyourplacePage />} />
                <Route path='/knowledgebase' element={<KnowledgebasePage />} />
                <Route path='/article' element={<ArticlePage />} />
                <Route path='/faq' element={<FaqPage />} />
                <Route path='/contact' element={<ContactPage />} />
                <Route path='/cityoverview' element={<CityoverviewPage />} />
                <Route path='/testimonals' element={<TestimonalsPage />} />
                <Route path='/city' element={<CityPage />} />
            </Routes>

            <Footer />
        </>
    );
}

export default App;
