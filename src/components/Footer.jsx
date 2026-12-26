import React from 'react'
import { footerStyles as s } from '../assets/dummyStyles'
import { ArrowUpRight, Sparkle } from 'lucide-react'
import Brand from './Brand';

const Footer = () => {
  return (
    <footer className={s.footer}>
        <div className={s.innerContainer}>
            <div className={s.ctaCard}>
                <div className={s.ctaGlow}></div>
                <div className={s.ctaContent}>
                    <div>
                        <p className={s.ctaEyebrow}>
                            <Sparkle size={14} /> Your next application starts here
                        </p>
                        <h2 className={s.ctaTitle}>
                            Make your strongest experience easy to see.
                        </h2>
                    </div>
                    <h3 className={s.ctaButton}>
                        Analyse my resume <ArrowUpRight size={15} />
                    </h3>
                </div>
            </div>

            <div className={s.midSection}>
                <div>
                    <Brand variant="footer" />
                    <p className={s.brandDescription}>
                        Clearer resume feedback for the details that matter most in a recruiter's first scan.
                    </p>
                </div>

                <div className={s.navLinks}>
                    <a href="#analyser" className={s.navLink}>
                        Resume checker
                    </a>

                    <a href="#how-it-works" className={s.navLink}>
                        How-it-works
                    </a>

                    <a href="#features" className={s.navLink}>
                        Features
                    </a>

                    <a href="#top" className={s.navLink}>
                        Back to top
                    </a>
                </div>
            </div>

            <div className={s.bottomBar}>
                <p>
                    &copy;{new Date().getFullYear()} CVerza. Built for clearer application.
                </p>
                <p>Resume text sent to Google Gemini * No account required</p>
            </div>
        </div>
    </footer>
  );
};

export default Footer
