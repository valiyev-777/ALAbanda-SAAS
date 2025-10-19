import About from "./components/section/About";
import Ads from "./components/section/Ads";
import Footer from "./components/section/Footer";
import Header from "./components/section/Header";
import Hero from "./components/section/Hero";
import LatestNews from "./components/section/LatestNews";
import RecentWork from "./components/section/RecentWork";
import Services from "./components/section/Services";
import Testemonial from "./components/section/Testemonial";

function App() {
  return (
    <>
      <Header />
      <Hero />
      <Ads />
      <Services />
      <RecentWork />
      <About />
      <LatestNews />
      <Testemonial />
      <Footer />
    </>
  );
}

export default App;
