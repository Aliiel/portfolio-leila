import "animate.css";
import Header from "./components/header";
import Footer from "./components/footer";
import Home from "./components/home";
import About from "./components/about";

export default function Page() {
  return (
    <div className="w-screen min-h-screen bg-[url('/BoliviaInteligente-bg.jpg')] bg-cover bg-center bg-fixed">
      <div className="scroll-smooth">
        <Header />
        <Home />
        <About />
        <Footer />
      </div>
    </div>
  );
}
