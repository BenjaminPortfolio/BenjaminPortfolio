import { useEffect, useState } from "react";
import { transform } from "motion";
import DesktopMap from "./home_desktop/DesktopMap";
import MobileMap from "./home_mobile/MobileMap";

const MAP_ITEMS = [
  {
    id: "projects",
    label: "Projects",
    imageSrc: "/assets/home/house_jump_gif2.webp",

    desktop: {
      position: {
        top: "17.2%",
        left: "3.5%",
        width: "17.9%",
      },
      tagPosition: {
        top: "0%",
        // right: "43%",
        right: "50%",
        transform: "translate(50%)",
      },
    },

    mobile: {
      position: {
        top: "0%",
        left: "12%",
        width: "49%",
      },
      tagPosition: {
        top: "9%",
        right: "34%",
      },
    },
  },

  {
    id: "about",
    label: "About the artist",
    videoSrc: "/assets/home/boy_withoutbg.webm",

    desktop: {
      position: {
        top: "36.4%",
        left: "31.1%",
        width: "15.1%",
      },
      tagPosition: {
        top: "-35%",
        left: " 52%",
        transform: "translate(-50%)",
      },
    },

    mobile: {
      position: {
        top: "27%",
        left: "50%",
        width: "40%",
      },
      tagPosition: {
        top: "-50%",
        left: "",
      },
    },
  },

  {
    id: "services",
    label: "Services",
    imageSrc: "/assets/home/services_withoutbg.webp",

    desktop: {
      position: {
        top: "35.6%",
        left: "47.0%",
        width: "31.9%",
      },
      tagPosition: {
        top: "-12%",
        left: "50%",
        transform: "translate(-50%)",
      },
      mediaOffsetY: "-180px",
    },

    mobile: {
      position: {
        top: "38%",
        left: "5%",
        width: "75%",
      },
      tagPosition: {
        top: "-5%",
        left: "",
      },
    },
  },

  {
    id: "contact",
    label: "Contact",
    videoSrc: "/assets/home/ship_withoutbg.webm",

    desktop: {
      position: {
        top: "-20%",
        left: "76.9%",
        width: "23.1%",
      },
      tagPosition: {
        top: "40%",
        left: "25%",
      },
    },

    mobile: {
      position: {
        top: "63%",
        right: "-10%",
        width: "70%",
      },
      tagPosition: {
        top: "35%",
        right: "50%",
      },
    },
  },
];

export default function HomePage({
  onProjectsClick,
  onAboutClick,
  onContactClick,
  onServicesClick,
}) {
  const handleClick = (id) => {
    if (id === "projects" && onProjectsClick) onProjectsClick();
    if (id === "about" && onAboutClick) onAboutClick();
    if (id === "contact" && onContactClick) onContactClick();
    if (id === "services" && onServicesClick) onServicesClick();
  };

  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return isMobile ? (
    <MobileMap mapItems={MAP_ITEMS} handleClick={handleClick} />
  ) : (
    <DesktopMap mapItems={MAP_ITEMS} handleClick={handleClick} />
  );
}
