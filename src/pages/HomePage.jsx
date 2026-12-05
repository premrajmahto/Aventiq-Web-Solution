import { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import WhyChooseUs from '../components/WhyChooseUs';
import Portfolio from '../components/Portfolio';
import Process from '../components/Process';
import Pricing from '../components/Pricing';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function HomePage() {
  const [preselectedTopic, setPreselectedTopic] = useState('Website Development');

  return (
    <div className="min-h-screen bg-[#080B16] text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services onSelectService={setPreselectedTopic} />
        <WhyChooseUs />
        <Portfolio onProjectInquiry={setPreselectedTopic} />
        <Process />
        <Pricing onSelectPlan={setPreselectedTopic} />
        <Testimonials />
        <FAQ />
        <Contact preselectedTopic={preselectedTopic} />
      </main>
      <Footer />
    </div>
  );
}
