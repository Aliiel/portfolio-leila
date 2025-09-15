import "animate.css";
import Header from "./components/header";
import Footer from "./components/footer";
import Home from "./components/home";

export default function Page() {
  return (
    <div className="scroll-smooth">
      <Header />
      <Home />
      <Footer />
    </div>
  );
}
