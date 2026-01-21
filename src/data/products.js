import chanel from "../assets/images/products/bag.png";
import gucci from "../assets/images/products/cap.png";
import ysl from "../assets/images/products/bag1.png";
import dior from "../assets/images/products/bag2.png";
import heartIcon from "../assets/icons/Heart.png"

export const products = [
  {
    id: 1,
    brand: "CHANEL",
    title: "The Classic Chanel Flap in Black Lambskin",
    price: "$7,125",
    oldPrice: "$9,500",
    discount: "-25%",
    condition: "LIKE NEW",
    liked: false,
    image: chanel,
    likeIcon: heartIcon,
  },
  {
    id: 2,
    brand: "GUCCI",
    title: "Gucci Heritage Fedora in Wool Felt",
    price: "$750",
    oldPrice: null,
    discount: null,
    condition: "VERY GOOD",
    liked: false,
    image: gucci,
    likeIcon: heartIcon,
  },
  {
    id: 3,
    brand: "SAINT LAURENT",
    title: "Sac de Jour in Structured Leather",
    price: "$2,900",
    oldPrice: null,
    discount: null,
    condition: "LIKE NEW",
    liked: false,
    image: ysl,
    likeIcon: heartIcon,
  },
  {
    id: 4,
    brand: "DIOR",
    title: "Lady Dior Medium in Matte Cannage Leather",
    price: "$4,176",
    oldPrice: "$5,800",
    discount: "-28%",
    condition: "LIKE NEW",
    liked: false,
    image: dior,
    likeIcon: heartIcon,
  },
];
