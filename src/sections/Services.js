import React from "react";
import { Container, Div } from "../styles/styles";
import styled from "styled-components";
import { useScroll } from "../util/useScroll";
import { motion } from "framer-motion";
import { slideAnim } from "../animation";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faRobot, faTerminal, faWaveSquare, faBullseye } from '@fortawesome/free-solid-svg-icons';
import { useLanguage } from '../context/LanguageContext';

const ICONS = [faRobot, faTerminal, faWaveSquare, faBullseye];

const Services = () => {
  const [ref, controls] = useScroll();
  const { t } = useLanguage();
  
  const servicesData = t('services.items');

  return (
    <Div>
      <StyledServices animate={controls} ref={ref} id="services" variants={slideAnim.up}>
        <motion.h2><span>02.</span> {t('services.title')}</motion.h2>
        <ServicesGrid>
          {servicesData.map((service, index) => (
            <ServiceCard key={index}>
              <ServiceIcon><FontAwesomeIcon icon={ICONS[index]} /></ServiceIcon>
              <ServiceTitle>{service.title}</ServiceTitle>
              <ServiceDescription>{service.description}</ServiceDescription>
              <FeaturesList>
                {service.features.map((feature, idx) => (
                  <Feature key={idx}>• {feature}</Feature>
                ))}
              </FeaturesList>
            </ServiceCard>
          ))}
        </ServicesGrid>
      </StyledServices>
    </Div>
  );
};

const StyledServices = styled(Container)`
  padding-top: 5rem;
  max-width: 1080px;
  min-height: 50vh;
  flex-direction: column;
  align-items: flex-start;
`;

const ServicesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 380px), 1fr));
  gap: 2rem;
  width: 100%;
  margin-top: 2rem;
`;

const ServiceCard = styled(motion.div)`
  background: var(--color-bg);
  border: 1px solid var(--color-line);
  border-radius: 8px;
  padding: 2rem;
  transition: all 0.3s ease;

  &:hover {
    border-color: var(--color-main);
  }
`;

const ServiceIcon = styled.div`
  font-size: 1.6rem;
  color: var(--color-main);
  margin-bottom: 1rem;
`;

const ServiceTitle = styled.h3`
  font-size: 1.3rem;
  margin-bottom: 1rem;
  color: var(--color-header);
  font-family: var(--font-sans);
`;

const ServiceDescription = styled.p`
  font-size: 0.9rem;
  line-height: 1.6;
  margin-bottom: 1.5rem;
  color: var(--color-text);
`;

const FeaturesList = styled.ul`
  list-style: none;
  padding: 0;
`;

const Feature = styled.li`
  font-size: 0.85rem;
  margin-bottom: 0.5rem;
  color: var(--color-header);
`;

export default Services;