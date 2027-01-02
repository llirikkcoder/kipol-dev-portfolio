import React from 'react';
import styled from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowUpRightFromSquare, faCode } from '@fortawesome/free-solid-svg-icons';
import { Technologies } from '../styles/styles';
import { useLanguage } from '../context/LanguageContext';

function Featured({ project }) {
  const { t, language } = useLanguage();
  const { title, text, image, tech, demo, code, featured } = project;
  const name = title[language];
  const picture = <img src={image} alt={name} loading="lazy" width="1280" height="720" />;

  return (
    <Card $featured={featured}>
      {demo ? (
        <Picture as="a" href={demo} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">
          {picture}
        </Picture>
      ) : (
        <Picture>{picture}</Picture>
      )}
      <Body>
        <h3>{name}</h3>
        <p>{text[language]}</p>
        <Technologies>
          {tech.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </Technologies>
        {(demo || code) && (
          <Links>
            {demo && (
              <a href={demo} target="_blank" rel="noreferrer" aria-label={`${t('projects.demo')}: ${name}`}>
                <FontAwesomeIcon icon={faArrowUpRightFromSquare} /> {t('projects.demo')}
              </a>
            )}
            {code && (
              <a href={code} target="_blank" rel="noreferrer" aria-label={`${t('projects.code')}: ${name}`}>
                <FontAwesomeIcon icon={faCode} /> {t('projects.code')}
              </a>
            )}
          </Links>
        )}
      </Body>
    </Card>
  );
}

const Card = styled.article`
  display: flex;
  flex-direction: column;
  grid-column: span ${(props) => (props.$featured ? 3 : 2)};
  background: var(--color-bg-2);
  border: 1px solid var(--color-border);
  border-radius: 14px;
  overflow: hidden;
  transition: border-color 0.2s ease;
  &:hover {
    border-color: var(--color-main);
  }
  h3 {
    font-size: ${(props) => (props.$featured ? '1.35rem' : '1.05rem')};
  }
  p {
    font-size: ${(props) => (props.$featured ? '0.95rem' : '0.85rem')};
    letter-spacing: 0.2px;
  }
  @media (max-width: 900px) {
    grid-column: span 3;
  }
  @media (max-width: 620px) {
    grid-column: 1 / -1;
  }
`;

const Picture = styled.div`
  display: block;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top;
    transition: transform 0.4s ease;
  }
  ${Card}:hover & img {
    transform: scale(1.03);
  }
`;

const Body = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 0.75rem;
  padding: 1.25rem;
`;

const Links = styled.div`
  display: flex;
  gap: 1.5rem;
  margin-top: auto;
  padding-top: 0.5rem;
  font-size: 0.85rem;
  a {
    color: var(--color-main);
    padding: 0.25rem 0;
  }
  a:hover {
    text-decoration: underline;
  }
`;

export default Featured;
