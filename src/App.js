
import './App.css';
// Shared component styles
import './Styles/HomeComponents/HowItWorks.css';
import './Styles/HomeComponents/SuccessPage.css';
import './Styles/HomeComponents/Comparison.css';
import './Styles/HomeComponents/RentalSearch.css';
import './Components/CommonComponents/Reviews.css';
import React, { Suspense, lazy } from 'react';

import Navbar from './Layout/Navbar';
import Footer from './Layout/Footer';
import { Route, Routes } from 'react-router-dom';
import Scrolltotop from './Components/ScrollToTop.jsx';

// Lazy-loaded pages
const HomePage = lazy(() => import('./Pages/HomePage.jsx'));
const HowitworksPage = lazy(() => import('./Pages/HowItWorksPage.jsx'));
const PricingPage = lazy(() => import('./Pages/PricingPage'));
const AboutPage = lazy(() => import('./Pages/AboutPage'));
const RealestateagentsPage = lazy(() => import('./Pages/RealEstateAgentsPage.jsx'));
const RealestateagentPage = lazy(() => import('./Pages/RealEstateAgentPage.jsx'));
const RentoutyourplacePage = lazy(() => import('./Pages/RentOutYourPlacePage.jsx'));
const KnowledgebasePage = lazy(() => import('./Pages/KnowledgeBasePage.jsx'));
const ArticlePage = lazy(() => import('./Pages/ArticlePage'));
const FaqPage = lazy(() => import('./Pages/FaqPage'));
const ContactPage = lazy(() => import('./Pages/ContactPage'));
const CityoverviewPage = lazy(() => import('./Pages/CityOverviewPage.jsx'));
const TestimonalsPage = lazy(() => import('./Pages/TestimonialsPage.jsx'));
const CityPage = lazy(() => import('./Pages/CityPage.jsx'));

function App() {
    return (
        <>
            <Scrolltotop />

            <Navbar />

            <Suspense fallback={null}>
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
            </Suspense>

            <Footer />
        </>
    );
}

export default App;
