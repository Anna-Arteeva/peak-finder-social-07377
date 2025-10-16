// Route images
import bavariaImg from "@/assets/route-bavaria.jpg";
import dolomitesImg from "@/assets/route-dolomites.jpg";
import swissImg from "@/assets/route-swiss.jpg";
import lakeDistrictImg from "@/assets/route-lake-district.jpg";
import pyreneesImg from "@/assets/route-pyrenees.jpg";
import tyrolImg from "@/assets/route-tyrol.jpg";

export interface Route {
  id: number;
  title: string;
  location: string;
  duration: string;
  distance: string;
  elevation: string;
  difficulty: string;
  rating: number;
  reviews: number;
  completions: number;
  author: {
    name: string;
    avatar: string;
  };
  image: string;
}

export const routes: Route[] = [
  {
    id: 1,
    title: "Uetliberg (from Albisgütli)",
    location: "Zurich, Switzerland",
    duration: "01:12",
    distance: "3.5km",
    elevation: "323m",
    difficulty: "Easy",
    rating: 4.5,
    reviews: 93,
    completions: 512,
    author: {
      name: "Julien",
      avatar: "/placeholder.svg",
    },
    image: swissImg,
  },
  {
    id: 2,
    title: "Wank",
    location: "Garmisch-Partenkirchen, Germany",
    duration: "05:19",
    distance: "13.3km",
    elevation: "1107m",
    difficulty: "Medium",
    rating: 4.2,
    reviews: 62,
    completions: 1064,
    author: {
      name: "Amit",
      avatar: "/placeholder.svg",
    },
    image: bavariaImg,
  },
  {
    id: 3,
    title: "Schliersee to Tegernsee in 5h",
    location: "Bavaria, Germany",
    duration: "04:56",
    distance: "14.6km",
    elevation: "643m",
    difficulty: "Medium",
    rating: 4.8,
    reviews: 49,
    completions: 1066,
    author: {
      name: "Patrick",
      avatar: "/placeholder.svg",
    },
    image: lakeDistrictImg,
  },
  {
    id: 4,
    title: "Hoher Kranzberg and three panorama lakes",
    location: "Mittenwald, Germany",
    duration: "04:37",
    distance: "14.6km",
    elevation: "614m",
    difficulty: "Easy",
    rating: 4.6,
    reviews: 45,
    completions: 936,
    author: {
      name: "Lars",
      avatar: "/placeholder.svg",
    },
    image: dolomitesImg,
  },
  {
    id: 5,
    title: "Pottenstein Ring Trail",
    location: "Franconia, Germany",
    duration: "04:30",
    distance: "18km",
    elevation: "1982m",
    difficulty: "Difficult",
    rating: 4.7,
    reviews: 78,
    completions: 1192,
    author: {
      name: "Luisa",
      avatar: "/placeholder.svg",
    },
    image: pyreneesImg,
  },
  {
    id: 6,
    title: "Zugspitze via Reintal",
    location: "Garmisch-Partenkirchen, Germany",
    duration: "08:45",
    distance: "21km",
    elevation: "2200m",
    difficulty: "Very Difficult",
    rating: 4.9,
    reviews: 156,
    completions: 2847,
    author: {
      name: "Michael",
      avatar: "/placeholder.svg",
    },
    image: tyrolImg,
  },
];

export const difficultyLevels = ["Very Easy", "Easy", "Medium", "Medium Difficult", "Difficult", "Very Difficult"];

export const getDifficultyColor = (difficulty: string) => {
  switch (difficulty) {
    case "Very Easy":
    case "Easy":
      return "bg-green-100 text-green-800 border-green-200";
    case "Medium":
      return "bg-yellow-100 text-yellow-800 border-yellow-200";
    case "Medium Difficult":
      return "bg-orange-100 text-orange-800 border-orange-200";
    case "Difficult":
      return "bg-red-100 text-red-800 border-red-200";
    case "Very Difficult":
      return "bg-red-200 text-red-900 border-red-300";
    default:
      return "bg-secondary text-secondary-foreground border-border";
  }
};
