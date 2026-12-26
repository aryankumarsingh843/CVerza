import React, { useState } from 'react'
import { navbarStyles as s} from "../assets/dummyStyles";
import Brand from './Brand'
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [menuOpen, setmenuOpen] = useState(false)

  const jumpTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth"});
    setmenuOpen(false);
  };

  return (
    <header className={s.header}>
    <Brand onClick={() => setmenuOpen(false)} />

    <nav className={s.desktopNav}>
      <button onClicks={() => jumpTo("how-it-works")} className={s.navButton}>
        How it Works
      </button>

      <button onClicks={() => jumpTo("features")} className={s.navButton}>
        Features
      </button>
    </nav>

    <div className={s.desktopCta}>
      <button onClick={() => jumpTo("analyser")} className={s.ctaButton}>
        Analyse my resume
      </button>
    </div>
    
    <button onClick={() => setmenuOpen(!menuOpen)} className={s.menuToggle}>
      {menuOpen ? <X size={20} /> : <Menu size={20} />}
    </button>

    {/* Mobile Navigation ma chalna ka liya */}

    {menuOpen && (
      <div className={s.mobileMenu}>
        {["How it works", "Features"].map((item) => (
          <button key={item} onClick={() => jumpTo(item.toLowerCase().replaceAll(" ", "-"))}
          className={s.mobileMenuItem}
          >
            {item}
          </button>
        ))}

        <button onClick={() => jumpTo("analyser")} className={`${s.ctaButton} w-full mt-2`}>
          Analyse my resume
        </button>
      </div>
    )}
  </header>
  )
}

export default Navbar
