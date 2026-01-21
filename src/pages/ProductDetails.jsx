import Footer from "../components/Footer";
import CustomerReviews from "../components/hero/CustomerReviews";
import ProductHero from "../components/hero/ProductHero";
import YouMayAlsoLike from "../components/hero/YouMayAlsoLike";
import Navbar from "../components/layout/Navbar";
import TopBar from "../components/layout/TopBar";

const ProductDetails = () => {
  return (
    <>
    <TopBar />
    <Navbar />
      {/* SECTION 1 */}
      <ProductHero />

      {/* SECTION 2 */}
      <CustomerReviews />

      {/* SECTION 3 */}
      <YouMayAlsoLike />

      {/* SECTION 4 */}
      <Footer />
    </>
  );
};

export default ProductDetails;
