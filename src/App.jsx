import './App.css'
import Nav from './Components/Nav/Nav'
import Hero from './Components/Hero/Hero'
import StatsSection from './Components/Stats/StatsSection'
import SmmPanel from './Components/SmmPanel/SmmPanel'
import PlaceOrder from './Components/PlaceOrder/PlaceOrder'
import PaymentMethods from './Components/PaymentMethods/PaymentMethods'
import KeyFeatures from './Components/KeyFeatures/KeyFeatures'
import Advantage from './Components/Advantage/Advantage'
import Benefit from './Components/Benefit/Benefit'
import Earn from './Components/Earn/Earn'
import Choose from './Components/Choose/Choose'
import Feedback from './Components/Feedback/Feedback'
import BestProvider from './Components/BestProvider/BestProvider'
import MostAskedQuestion from './Components/MostAskedQuestion/MostAskedQuestion'
import Blog from './Components/Blog/Blog'
import Pay from './Components/Pay/Pay'
import Footer from './Components/Footer/Footer'

function App() {
  return (
    <>
      <Nav />
      <Hero />
      <StatsSection />
      <SmmPanel />
      <PlaceOrder />
      <PaymentMethods />
      <KeyFeatures id="payment-features" />
      <Advantage />
      <Earn />
      <KeyFeatures />
      <Benefit />
      <Choose />
      <KeyFeatures />
      <Feedback />
      <BestProvider />
      <MostAskedQuestion />
      <Blog />
      <Pay />
      <Footer />
    </>
  )
}

export default App
