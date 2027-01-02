import React, { useState } from 'react';
import styled from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMoon, faBars, faTimes, faSun } from '@fortawesome/free-solid-svg-icons';
import { staggerAnim, slideAnim } from "../animation";
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';


const Nav = ( {toggleTheme, theme} ) => {
  const [isMenuActive, toggleMenu] = useState(false);  
  const { pathname } = useLocation();
  const { language, toggleLanguage, t } = useLanguage();

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <Container>
      <StyledNav variants={slideAnim.down} initial="hidden" animate="show" >
          <Logo onClick={scrollTop}>
            <Link to="/"><h1> &lt;<span>Kirill Pavliashik </span>/&gt;</h1></Link>
          </Logo>
          { pathname === "/" && (
            <>
            <NavLinks variants={staggerAnim} className={isMenuActive ? "active" : ""}>
              <NavLink variants={slideAnim.down}>
                <a href="#about" onClick={() => toggleMenu(false)}><span>01.</span> {t('nav.about')}</a>
              </NavLink>
              <NavLink variants={slideAnim.down}>
                  <a href="#services" onClick={() => toggleMenu(false)}><span>02.</span> {t('nav.services')}</a>
              </NavLink>
              <NavLink variants={slideAnim.down}>
                  <a href="#projects" onClick={() => toggleMenu(false)}><span>03.</span> {t('nav.projects')}</a>
              </NavLink>
              <NavLink variants={slideAnim.down}>
                  <a href="#open-source" onClick={() => toggleMenu(false)}><span>04.</span> {t('nav.openSource')}</a>
              </NavLink>
              <NavLink variants={slideAnim.down}>
                  <a href="#technologies" onClick={() => toggleMenu(false)}><span>05.</span> {t('nav.technologies')}</a>
              </NavLink>
              <NavLink variants={slideAnim.down}>
                  <a href="#contact" onClick={() => toggleMenu(false)}><span>06.</span> {t('nav.contact')}</a>
              </NavLink>
              <NavLink variants={slideAnim.down}>
                <Label className="label">
                    {theme === "light" ? <FontAwesomeIcon icon={faMoon} /> : <FontAwesomeIcon icon={faSun} />}
                    <input onClick={toggleTheme}/>
                </Label>
              </NavLink>
              <NavLink variants={slideAnim.down}>
                <LangButton onClick={toggleLanguage}>
                  {language === 'ru' ? 'EN' : 'RU'}
                </LangButton>
              </NavLink>
            </NavLinks>
            { /* MOBILE BURGER*/}
            <Burger onClick={() => toggleMenu(!isMenuActive)}>
              <FontAwesomeIcon icon={isMenuActive ? faTimes : faBars}></FontAwesomeIcon>
            </Burger>
            </>
          )}
      </StyledNav>
    </Container>
  ) 
}
const Container = styled(motion.div)`
  z-index: 1;
  position: fixed;
  left: 0;
  right: 0;
  background: linear-gradient(to bottom, var(--color-bg) 0%, rgba(0,0,0,0) 100%);
`

const StyledNav = styled(motion.nav)`
  max-width: 1080px;
  margin: auto;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
`

const NavLinks = styled(motion.ul)`
  display: flex;
  align-items: center;
  gap: 1.5rem;
  backdrop-filter: blur(10px);
  background-color: var(--color-nav);
  border: 2px solid var(--color-border);
  border-radius: 10px;
  padding: 0.75rem 1.5rem;
  @media (max-width: 1140px){
    transform: translateX(100%) !important;
    transition: 0.3s ease-in-out;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
  }
  &.active{
    transform: translateX(0%) !important;
  }
`

const NavLink = styled(motion.li)`
  font-size: 0.8rem;
  a span {
    color: var(--color-main);
    font-family:  var(--font-mono);
    font-size: 0.7rem;
  }
  @media (max-width: 1140px){
    font-size: 1.6rem;
    a span {
    font-size: 1.2rem;
  }
  }
`

const Burger = styled(motion.div)`
  display: none;
  color: var(--color-main);
  font-size: 1.2rem;
  @media (max-width: 1140px){
    display: flex;
    align-items: center;
    background: var(--color-second);
    height: 40px;
    width: 40px;
    border-radius: 50%;
    z-index: 2;
    justify-content: center;
  }
`

const Label = styled.label`
  cursor: pointer;
  input {
    opacity: 0;
    margin: 0;
    padding: 0;
    width:  0;
  }
`

const Logo = styled(motion.div)`
  z-index: 2;
  display: flex;
  align-items: center;
  h1{
    font-size: 1.2rem;
    font-weight: lighter;
  }
  h1 span{
    color: var(--color-main);
  }
`

const LangButton = styled.button`
  background: none;
  border: 1px solid var(--color-main);
  color: var(--color-main);
  padding: 0.3rem 0.6rem;
  border-radius: 4px;
  font-size: 0.8rem;
  cursor: pointer;
  font-family: var(--font-mono);
  transition: all 0.3s ease;
  
  &:hover {
    background: var(--color-main);
    color: var(--color-bg);
  }
`

export default Nav;