import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop.jsx'
import MainLayout from './components/layouts/MainLayout.jsx'
import Home from './Pages/Home.jsx'
import OurDesigns from './Pages/OurDesigns.jsx'
import AboutUs from './Pages/AboutUs.jsx'
import Contact from './Pages/Contact.jsx'
import ResidentialInteriors from './Pages/ResidentialInteriors.jsx'
import ModularKitchens from './Pages/ModularKitchens.jsx'
import CommercialSpaces from './Pages/CommercialSpaces.jsx'
import Design3D from './Pages/Design3D.jsx'
import ServiceDetailPage from './Pages/ServiceDetailPage.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="designs" element={<OurDesigns />} />
          <Route path="about" element={<AboutUs />} />
          <Route path="contact" element={<Contact />} />
          <Route path="services/residential" element={<ResidentialInteriors />} />
          <Route path="services/modular-kitchens" element={<ModularKitchens />} />
          <Route path="services/commercial" element={<CommercialSpaces />} />
          <Route path="services/3d-design" element={<Design3D />} />
          <Route path="services/:category/:slug" element={<ServiceDetailPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
