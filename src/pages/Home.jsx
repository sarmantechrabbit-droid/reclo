import { useState } from "react";

import TopBar from "../components/layout/TopBar";
import Navbar from "../components/layout/Navbar";
import Hero from "../components/hero/Hero";
import Stats from "../components/stats/Stats";
import EssentialPieces from "../components/product/EssentialPieces";
import CategoryGrid from "../components/hero/CategoryGrid";
import CraftedSection from "../components/hero/CraftedSection";
import CuratedForYou from "../components/hero/CuratedForYou";
import Footer from "../components/Footer";
import SearchPanel from "../components/layout/SearchPanel";

const Home = () => {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <div className="w-full">

      {/* TopBar + Navbar */}
      <div className="flex flex-col">
        <TopBar />
        <Navbar setSearchOpen={setSearchOpen} />
      </div>

      {/* SEARCH OVERLAY */}
      {searchOpen && (
        <SearchPanel onClose={() => setSearchOpen(false)} />
      )}

      {/* MAIN CONTENT (HIDDEN WHEN SEARCH IS OPEN) */}
      {!searchOpen && (
        <>
          <Hero />
          <Stats />
          <EssentialPieces />
          <CategoryGrid />
          <CraftedSection />
          <CuratedForYou />
          <Footer />
        </>
      )}
    </div>
  );
};

export default Home;
