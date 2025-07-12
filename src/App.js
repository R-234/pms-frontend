import React from 'react';
import '../src/styles/Global.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AlertProvider } from './context/AlertContext'; // adjust path if needed

import { Helmet } from 'react-helmet';


import Navbar from './components/Navbar';
import Login from './features/auth/Login';
import Registration from './features/auth/Registration';
import Home from './pages/home/Home'; // Importing the page components
import About from './pages/about/About';
import Footer from './components/Footer';
// import NotFound from './components/Notfound';
import GnContractor from './pages/services/gernal_contractor/GnContractor';
import Contact from './pages/contact/Contact';
// import ChatBot from './components/ChatBot';
import Flooring from './pages/services/sub_contractor/Flooring'
import Drywall from './pages/services/sub_contractor/Drywall'
import Painting from './pages/services/sub_contractor/Painting'
import Siding from './pages/services/sub_contractor/Siding';
import Lumber from './pages/services/sub_contractor/Lumber';
import Concrete from './pages/services/sub_contractor/Concrete';
import Masonry from './pages/services/sub_contractor/Masonry';
import Roofing from './pages/services/sub_contractor/Roofing';
import Insulation from './pages/services/sub_contractor/Insulation';
import Demolition from './pages/services/sub_contractor/Demolition';
import Electrical from './pages/services/sub_contractor/Electrical';
import Mep from './pages/services/sub_contractor/Mep';
import Opening from './pages/services/sub_contractor/Opening';
import Policies from './pages/policies/Policies';
import Faq from './pages/faq/Faq';
import Blog from './pages/blog/Blog';


import './App.css';
import ApproveUser from './features/auth/ApproveUser';
function App() {

  
    const SEO = ({ title, description, keywords }) => (
      <Helmet>
          <title>{title}</title>
          <meta name="description" content={description} />
          <meta name="keywords" content={keywords} />
          <meta name="author" content="Surya Group" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <meta name="robots" content="index, follow" />
          <link rel="canonical" href="https://suryagroup.us" />
          
          <script type="application/ld+json">
            {`
            {
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Surya Group",
              "url": "https://suryagroup.us",
              "description": "Expert Construction Estimation Services for Commercial & Residential Projects."
            }
            `}
          </script>
      </Helmet>
  );
  // ✅ Layout Wrapper for Consistent SEO and Layout
  const LayoutWrapper = ({ title, description, keywords, children }) => (
    <>
        <SEO title={title} description={description} keywords={keywords} />
        
        <Navbar />
        {/* <ChatBot /> */}
        {children}
        <Footer />
    </>
  );
  return (
    <Router>
      <AlertProvider>
      <Routes>
          {/* <Route path="/" element={<><Navbar /><Home /><Footer /></>} /> */}
          <Route path="/" element={<LayoutWrapper title="Construction Estimation Solution | Surya Group" description="Surya Group's Construction Management Platform" keywords="construction, sg, estimation, project management, surya group, construction service, laobr estimate, construction estimate, accurate estimate, construction solution, sg estimation, sg estimating, construction cost calculator, Lumber Estimation, Lumber takeoff, framing estimate, lumber budgeting, cost estimate, Flooring Estimation, flooring estimation, flooring takeoff, flooring material estimate, flooring, painting, painting estimate, paint estimation,paint takeoff, painting takeoff, paint price, paint cost calculator, paint bid, siding, siding estimate, siding estimator, siding invoice, siding takeoff, Roofing Estimation, Roofing takeoff, roof finish, takeoff, mep estimation, mep takeoff, electrical estimating, electrical takeoff, electrical bid, opening takeoff, hardware takeoff, hardware estimate, opening estimate, opening & hardware, suryagroup "><Home /></LayoutWrapper>} />
          <Route path="/about" element={<LayoutWrapper title="About Us - Learn More About Surya Group" description="Learn about our services and values." keywords="about surya group, company mission, residential estimateion, commercial estimation estimation service, Estimating software, construction industry, Accurate estimate, estimating service for contractor, estimating for construction"><About /></LayoutWrapper>} />
          <Route path="/contact-us" element={<LayoutWrapper title="Contact Us - Get in Touch with Our Estimation Experts | Surya Group" description="Contact our expert team." keywords="contact, construction services, contact surya group, contact us, estimating support, estimating help, help in your bids, contact to bid quotation, contact to estimating team, call surya group"><Contact /></LayoutWrapper>} />
          <Route path="/policy" element={<LayoutWrapper title="Policies - Company Policies and Guidelines | Surya Group" description="policy of surya group us" keywords="FAQs, support, help"><Policies /></LayoutWrapper>} />
          <Route path="/faq" element={<LayoutWrapper title="FAQ - Frequently Asked Questions About Estimation Services | Surya Group" description="Frequently asked questions." keywords="FAQs, support, help"><Faq /></LayoutWrapper>} />
          <Route path="/blog" element={<LayoutWrapper title="Blog - Construction Insights & Industry Updates | Surya Group" description="Read our latest articles." keywords="construction blog, articles"><Blog /></LayoutWrapper>} />

          <Route path="/login" element={<LayoutWrapper title="Login to Your Account - Secure Access | Surya Group" description="Login to your account." keywords="login, user access, user email, register now, sign in"><Login /></LayoutWrapper>} />
          <Route path="/registration" element={<LayoutWrapper title="Create an Account - Join Surya Group | Construction Estimation" description="Create a new account." keywords="sign up, register, login, request, create your profile, send project"><Registration /></LayoutWrapper>} />
          
          <Route path = "/approve-user" element = {<><Navbar /><ApproveUser/><Footer /></>} />

          {/* <Route element={<PrivateRoute><SwiftboardLayout/></PrivateRoute>}>
            <Route path="/swiftboard" element={<Overview />} />
            <Route path="/swiftboard/profile" element={<Profile />} />
            <Route path="/swiftboard/project-history" element={<ProjectHistory />} />
            <Route path="/swiftboard/send-project" element = {<SendProject />} />
            <Route path="/swiftboard/knowledge-base" element={<KnowledgeBase/>} />
            <Route path="/swiftboard/bill-invoices" element={<BillingInvoice/>} /> 
          </Route> */}
          

          <Route path="/general-contractor" element={<LayoutWrapper title="General Contractor Services - Expert Project Management | Surya Group" description="figure square footage for General Contractor Services" keywords="General Contractor, Services,  Expert Project Management,  Surya Group"><GnContractor /></LayoutWrapper>} />

          {/* <Route path = '/services/Flooring-Estimation' element = {<><Navbar /><Flooring/><Footer /></>} /> */}
          <Route path="/services/flooring-estimation" element={<LayoutWrapper title="Flooring Estimation - Accurate Flooring Cost Estimator | Surya Group" description="figure square footage for flooring" keywords="flooring estimation in texas, flooring, flooring estimate for florida, square feet tile, sq ft flooring, residential flooring, residential flooring estimator, commercial flooring, commercial flooring estimator, Hardwood flooring, laminate flooring, vinyl flooring, flooring takeoff, flooring cost, carpet flooring, sealed concrete, epoxy flooring, tile estimate, flooring cost, construction, vct floor, flooring cost estimator, flooring estimator"><Flooring /></LayoutWrapper>} />
          <Route path="/services/drywall-estimation" element={<LayoutWrapper title="Drywall Estimation - Professional Drywall Cost Estimation | Surya Group" description="how to estimate drywall" keywords="Drywall estimator, gypsum estimator florida, drywall estimating rule of thumb, drywall estimate in georgia, drywall cost estimator, drywall estimating services, how to estimate drywall, drywall repair estimate, drywall repair near me free estimate, estimating drywall cost, drywall estimator jobs, drywall estimates, drywall estimating software, drywall estimation, drywall installation cost estimator, drywall replacement estimate, estimate drywall mud, estimating complete drywall package, estimating drywall, estimating drywall sq ft, how to estimate drywall sheets, drywall cost estimator hang and finish, drywall estimate template, drywall estimator job description, drywall installation free estimates, drywall mud estimator, drywall repair estimates, drywall tape estimator, estimate drywall cost, how much do drywall estimators make, how to estimate ceiling drywall, how to estimate drywall repair cost"><Drywall /></LayoutWrapper>} />
          <Route path="/services/painting-estimation" element={<LayoutWrapper title="Painting Estimation -  Interior & Exterior Painting Takeoff | Surya Group" description="interior exterior painting takeoff" keywords="Painting cost estimator, painting takeoff florida, paint estimator alabama, painting estimate template, warehouse paint estimate florida, painting estimate, painting estimator jobs near me, paint estimator, painting estimate calculator, interior painting estimate, semi gloss, satin finish, matte finish, epoxy paint, commercial painting estimator, residential painting estimator, exterior painting estimate calculator, house painting estimate, painting estimates, paint coverage estimator, sherwin williams paint estimator, home painting cost estimator, how to write a painting estimate, interior painting estimate template, paint job estimates, how to estimate painting jobs, exterior painting estimate, painting estimator, interior painting cost, interior painting, interior paint estimate, benjamin moore paint estimator, labor cost for painting"><Painting /></LayoutWrapper>} />
          <Route path="/services/siding-estimation" element={<LayoutWrapper title="Siding Estimation - Fast & Reliable Siding Estimation Services | Surya Group" description="siding takeoff service" keywords="siding estimator, siding takeoff, siding estimator cost, siding estimator jobs, siding estimator salary, hardie siding estimator, james hardie siding estimator, menards siding estimator, metal siding estimator, lp siding estimator, fiber cement siding takeoff, nichiha siding, allura siding takeoff, allura siding estimate, smartside lp estimate, lp siding takeoff, siding cost estimator, siding piece estimate, siding pcs, siding piece price, lap siding takeoff, b&b siding takeoff, board and batten siding estimation"><Siding /></LayoutWrapper>} />
          <Route path="/services/lumber-estimation" element={<LayoutWrapper title="Lumber Estimation -  Expert Framing & Lumber Takeoff | Surya Group" description="lumber framing estimate in linear footage" keywords="framing estimation, how do i estimate the cost of framing, how to estimate framing materials, framing estimating software, wood framing estimating, framing estimating software, framing estimating, lumber estimating services near me cost, lumber estimating services near me reviews, lumber estimating software, lumber estimating services near me, lumber estimator, lumber estimator for shed, lumber estimator for walls, lumber estimator for deck, lumber estimator for house, lumber takeoff, lumber takeoff service, lumber takeoff software, lumber takeoff template excel, lumber takeoff calculator, lumber takeoff service near me, how to do a lumber takeoff,  lumber takeoff estimating, lumber takeoff services, lumber takeoff program, framing lumber takeoff list template, lumber takeoff template, Sheathing estimate, sheathing takeoff, i joist estimator, truss estimator, truss takeoff, simpson takeoff, simpson hardware estimate, hanger estimate, rough carpentry takeoff"><Lumber /></LayoutWrapper>} />
          <Route path="/services/concrete-estimation" element={<LayoutWrapper title="Concrete Estimation - Accurate Concrete Cost Estimation | Surya Group" description="concrete takeoff estimation service" keywords="concrete estimator Florida, concrete cost calculator Michigan, concrete estimate Texas, Concrete takeoff, concrete quotes Georgia, concrete pricing Ohio, concrete cost estimator South Carolina, concrete estimate calculator Alabama, concrete services North Carolina, concrete contractor Florida, concrete cost per yard Michigan, construction construction"><Concrete /></LayoutWrapper>} />
          <Route path="/services/masonry-estimation" element={<LayoutWrapper title="Masonry Estimation - Expert Brick & Stone Masonry Takeoff | Surya Group" description="how to estimate masonry construction" keywords="masonry estimator Florida, masonry cost calculator Michigan, masonry estimate Texas, masonry quotes Georgia, masonry pricing Ohio, masonry cost estimator South Carolina, masonry estimate calculator Alabama, masonry services North Carolina,n"><Masonry /></LayoutWrapper>} />
          <Route path="/services/roofing-estimation" element={<LayoutWrapper title="Roofing Estimation Services - Fast & Accurate | Surya Group" description="Get expert roofing estimates for residential and commercial projects. Contact Surya Group for fast, reliable, and accurate roofing cost calculations." keywords="roofing estimate calculator Florida, roofing estimate excel Texas, roofing estimate software Michigan, commercial roofing estimating Georgia, roofing cost estimator Ohio, roofing job estimate South Carolina, roofing material estimate Alabama, roofing contractor estimate North Carolina, residential roofing estimate New York, metal roofing cost estimate Pennsylvania, shingle roofing estimate Virginia, flat roofing estimate Massachusetts, roofing repair cost estimator New Jersey, roofing labor cost calculator Connecticut, roofing square footage calculator Maryland"><Roofing /></LayoutWrapper>} />
          <Route path="/services/insulation-&-moisture-protection" element={<LayoutWrapper title="Insulation & Moisture Protection - Insulation & Waterproofing Estimator | Surya Group" description="insulation estimataion and waterproofing" keywords="insulation estimate calculator Florida, insulation cost estimator Texas, residential insulation estimate Michigan, commercial insulation cost Ohio, attic insulation estimate Georgia, spray foam insulation cost estimator South Carolina, insulation and moisture control estimate Alabama, moisture barrier installation estimate North Carolina, crawl space moisture control estimate Virginia, home insulation estimate Pennsylvania, waterproofing estimate calculator Florida, basement waterproofing cost estimator Texas,"><Insulation /></LayoutWrapper>} />
          <Route path="/services/demolition-estimation" element={<LayoutWrapper title="Demolition Estimation - Safe & Efficient Demolition Cost Calculator | Surya Group" description="demolition takeoff and estimate" keywords="demolition estimation, demolition takeoff, csi div 2 estimate, remodelling estimator, re-construction"><Demolition /></LayoutWrapper>} />
          <Route path="/services/electrical-estimation" element={<LayoutWrapper title="Electrical Estimation - Electrical Cost Estimation & Takeoff | Surya Group" description="electrical bid takeoff Estimation services." keywords="electrical estimation, power construction, elecrical pricing, florida electrical estimator, texas electrical takeoff estimator, sensor estimation, elecrical panel cost estimate, electrical cost estimator new york"><Electrical /></LayoutWrapper>} />
          <Route path="/services/mep-estimation" element={<LayoutWrapper title="MEP Estimation - Mechanical, Electrical & Plumbing Estimation | Surya Group" description="Expert mep Estimation services." keywords="mep estimation, mep work productivity, mep takeoff, mep cost estimator texas, south carolina mep estimator, north carolina mep estimator"><Mep /></LayoutWrapper>} />
          <Route path="/services/openings-&-hardware" element={<LayoutWrapper title="Openings & Hardware Estimation - Door & Hardware Takeoff | Surya Group" description="opening Estimation services." keywords="opening estimation, opening takeoff, quality estimate for opening takeoff, how to calculate interior door"><Opening /></LayoutWrapper>} />

      </Routes>
      </AlertProvider>
    </Router>
  );
}

export default App;



