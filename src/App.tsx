import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';
import CustomCursor from '@/components/CustomCursor';
import FloatingButtons from '@/components/FloatingButtons';
import Home from '@/pages/Home';
import About from '@/pages/About';
import Training from '@/pages/Training';
import Locations from '@/pages/Locations';
import Branch from '@/pages/Branch';
import Space from '@/pages/Space';
import Reviews from '@/pages/Reviews';
import Membership from '@/pages/Membership';
import Contact from '@/pages/Contact';
import Booking from '@/pages/Booking';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <CustomCursor />
      <div className="min-h-screen bg-ink-bg flex flex-col">
        <Navigation />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/training" element={<Training />} />
            <Route path="/locations" element={<Locations />} />
            <Route path="/locations/:branchId" element={<Branch />} />
            <Route path="/space" element={<Space />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/membership" element={<Membership />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/book" element={<Booking />} />
          </Routes>
        </main>
        <Footer />
        <FloatingButtons />
      </div>
    </BrowserRouter>
  );
}
