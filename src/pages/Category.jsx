import TopBar from "../components/layout/TopBar";
import Navbar from "../components/layout/Navbar";
import CategoryHero from "../components/hero/CategoryHero";
import LuxuryShop from "../components/hero/LuxuryShop";
import CuratedForYou from "../components/hero/CuratedForYou";
import Footer from "../components/Footer";

const Category = () => {
  return (
    <>
      <TopBar />
      <Navbar />
      <CategoryHero />
      <LuxuryShop />
        <CuratedForYou />
        <Footer />
    </>
  );
};

export default Category;
