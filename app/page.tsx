import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import Touch from "./components/Tuch";
import { FaQ } from "react-icons/fa6";

export default function Home() {
  return (
    <main className="bg-white ">
      <FAQ />
      <Touch />
      <Footer />
    </main>
  );
}
