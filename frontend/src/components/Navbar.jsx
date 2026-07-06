import React, { useState,useEffect } from 'react'
import { navbarStyles } from '../assets/dummyStyles'
import { BaggageClaim, Clock, Menu, X } from "lucide-react";
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../Cartcontex';

const navItems = [
  { name: "Home", href: "/" },
  { name: "Watches", href: "/watches" },
  { name: "Contact", href: "/contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();
 
  const [active, setActive] = useState(location.pathname || "/");

  const{totalItems} = useCart(); // Access totalItems from CartContext
  const [loggedIn, setLoggedIn] = useState(()=>{
 
    try{
     return(
      localStorage.getItem("loggedIn") === "true" ||
      !!localStorage.getItem("authToken")
      )
      // Check if token exists in local storage
    }catch(error){
      console.error("Error checking login status:", error);
      return false;
    }
  } ); 

  useEffect(() => {
    setActive(location.pathname || "/");
  }, [location]);

  // to keep user logged-in for all the pages
useEffect(() => {
  const onStorage = (e) => {
    if (e.key === "isLoggedIn" || e.key === "authToken") {
      try {
        
        const isNowLoggedIn =
        
          localStorage.getItem("isLoggedIn") === "true" ||
          !!localStorage.getItem("authToken")
        
        
        setLoggedIn(isNowLoggedIn);
        
      } catch {
        setLoggedIn(false);
      }
    }
  };
  window.addEventListener("storage", onStorage);
  return () => window.removeEventListener("storage", onStorage);
}, []);
   

  const handleNavClick = (href) => {
      setActive(href);
      setOpen(false); 
  };

  //logout function to remove token and set loggedIn to false
  const handleLogout = () => {
    try{
    localStorage.removeItem("authToken");
    localStorage.removeItem("isLoggedIn");
  }catch(e) {
    setLoggedIn(false);
    setOpen(false);
    navigate("/");
  }
  }

  return (
    <header className={navbarStyles.header}>
      <nav className={navbarStyles.nav} role="navigation">
        <div className={navbarStyles.container}>

          {/* LOGO */}
          <div className={navbarStyles.brandContainer}>
            <div className={navbarStyles.logoContainer}>
              <Clock className={navbarStyles.logoIcon} />
            </div>
            <Link to="/" 
            onClick={() => handleNavClick("/")}
             className={navbarStyles.logoLink}
             >
              <span
               style={navbarStyles.logoTextStyle}
                className={navbarStyles.logoText}
                   >
                  Btom
                  </span>
            </Link>
          </div>

          {/* Desktop navigation */}
         <div className={navbarStyles.desktopNav}>
            {navItems.map((item) => {
              const isActive = active === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className={`${navbarStyles.navItemBase} ${
                    isActive ? navbarStyles.navItemActive : navbarStyles.navItemInactive}`}
                >
                 <span>
                  {item.name}
                  </span> 
                  <span className={`${navbarStyles.activeIndicator}${
                    isActive ? navbarStyles.activeIndicatorVisible : navbarStyles.activeIndicatorHidden
                  }
                  `}></span>
                </Link>
              );
            })}
          </div>
          {/* Right side */}
          <div className={navbarStyles.rightActions}>
            <Link to ="/cart" className={navbarStyles.cartLink}>
            <BaggageClaim className={navbarStyles.cartIcon} />
            {totalItem > 0 && (
              <span className={navbarStyles.cartBadge}>{totalItems}</span>  

            )}

             
            </Link>
            {!loggedIn ? (
              <Link to="/login" className={navbarStyles.accountLink}>
                <User className={navbarStyles.accountIcon} />
                <span className={navbarStyles.accountText}> Account</span>
                
              </Link>
            ) : (
              <button
                onClick={() => {handleLogout()}} className={navbarStyles.accountLink}>
                  <User className={navbarStyles.accountIcon} />
                  <span className={navbarStyles.accountText}> Logout </span>
                </button>
            )}

          </div>
          </div>

         

     
      </nav>
    </header>
  )
}

export default Navbar