import CustomLink from "./CustomLink";
import { useState, useEffect, useRef } from "react";
import closeIcon from "../images/svgs/close.svg";
import treasureIcon from "../images/svgs/treasure.svg";
import { useOnClickOutside } from "./Utility";
import UseScrollDirection from "./UseScrollDirection";

const Navbar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("spells");
  const scrollDirection = UseScrollDirection("down");
  const [isScrolledToTop, setIsScrolledToTop] = useState(true);
  const navLinks = [
    {
      name: "Spells",
      url: "/spells",
    },
    {
      name: "Items",
      url: "/items",
    },
    {
      name: "Bestiary",
      url: "/bestiary",
    },
    {
      name: "NPC Gen",
      url: "/npc-generator",
    },
  ];
  const handleHamburgerClick = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };
  const handleScroll = () => {
    setIsScrolledToTop(window.pageYOffset < 50);
    if (window.pageYOffset > 40) {
      setIsSidebarOpen(false);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const wrapperRef = useRef(null);
  useOnClickOutside(wrapperRef, () => setIsSidebarOpen(false));

  const onUpdateActiveLink = (value: string) => {
    setActiveLink(value);
    setIsSidebarOpen(false);
  };

  const onResize = (e: any) => {
    if (e.currentTarget.innerWidth > 849) {
      setIsSidebarOpen(false);
    }
  };

  const getHeaderClassName = () => {
    let classname = "nav";
    if (!isScrolledToTop) {
      classname += " scrolled";
      if (scrollDirection === "down") {
        classname += " scrolled-down";
      } else {
        classname += " scrolled-up";
      }
    }

    return classname;
  };

  return (
    <nav className={getHeaderClassName()}>
      <div className="navbar-constraint">
        <div className="navbar-title">D&D Search</div>
        <div className="navbar-links">
          <ol>
            {navLinks.map((navLink, index) => {
              return (
                <li key={index}>
                  <CustomLink to={navLink.url}>{navLink.name}</CustomLink>
                </li>
              );
            })}
          </ol>
        </div>
        <div ref={wrapperRef}>
          <button className="navbar-toggler" onClick={handleHamburgerClick}>
            <img
              src={isSidebarOpen ? closeIcon : treasureIcon}
              className={
                isSidebarOpen
                  ? "hamburger filter-orange"
                  : "hamburger filter-white"
              }
              alt="hamburger"
            />
          </button>
          <aside className={isSidebarOpen ? "nav-sidebar" : "nav-sidebar-hide"}>
            <nav className="nav-sidebar-inner">
              <ol>
                {navLinks.map((navLink, index) => {
                  return (
                    <li key={index}>
                      <a
                        href={navLink.url}
                        className={
                          activeLink === navLink.name
                            ? "active navbar-link"
                            : "navbar-link"
                        }
                        onClick={() => onUpdateActiveLink(navLink.name)}
                      >
                        {navLink.name}
                      </a>
                    </li>
                  );
                })}
              </ol>
            </nav>
          </aside>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;
