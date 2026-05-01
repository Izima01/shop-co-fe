import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import SignUpNotification from "./components/SignUpNotification";
import Brands from "./components/Brands";
import NewArrivals from "./components/NewArrivals";

function App() {
  return (
    <>
      <SignUpNotification />
      <Navbar />
      <HeroSection />
      <Brands />
      <NewArrivals />
    </>
  );
}

export default App;
