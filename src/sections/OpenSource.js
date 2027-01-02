import React from 'react';
import styled from 'styled-components';
import { Div } from '../styles/styles';
import { useLanguage } from '../context/LanguageContext';
import { openSource } from '../data/openSource';

function OpenSource() {
  const { t, language } = useLanguage();

  return (
    <Div>
      <StyledOpenSource id="open-source">
        <h2>
          <span>04.</span> {t('openSource.title')}
        </h2>
        <p>{t('openSource.text')}</p>
        <List>
          {openSource.map(({ name, lang, text }) => (
            <li key={name}>
              <a href={`https://github.com/llirikkcoder/${name}`} target="_blank" rel="noreferrer">
                {name}
              </a>
              <small>{lang}</small>
              <p>{text[language]}</p>
            </li>
          ))}
        </List>
      </StyledOpenSource>
    </Div>
  );
}

const StyledOpenSource = styled.section`
  max-width: 1080px;
  margin: 0 auto;
  padding: 5rem 2rem;
  > p {
    max-width: 40rem;
  }
  @media (max-width: 620px) {
    padding: 4rem 1.25rem;
  }
`;

const List = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 290px), 1fr));
  gap: 2rem;
  margin-top: 2.5rem;
  li {
    border-top: 1px solid var(--color-line);
    padding-top: 1rem;
  }
  a {
    font-family: var(--font-mono);
    font-size: 0.95rem;
    letter-spacing: 0;
    color: var(--color-main);
  }
  a:hover {
    text-decoration: underline;
  }
  small {
    margin-left: 0.75rem;
    color: var(--color-text);
  }
  p {
    margin-top: 0.5rem;
    font-size: 0.85rem;
    letter-spacing: 0.2px;
  }
`;

export default OpenSource;
