import React, { useState } from 'react';
import styled from 'styled-components';

import Featured from '../components/Featured';
import { useLanguage } from '../context/LanguageContext';
import { projects } from '../data/projects';

const GROUPS = ['all', 'ai', 'creative', 'web'];

function Projects() {
  const { t } = useLanguage();
  const [group, setGroup] = useState('all');
  const shown = projects.filter((project) => group === 'all' || project.group === group);

  return (
    <StyledProjects id="projects">
      <h2>
        <span>03.</span> {t('projects.title')}
      </h2>
      <Filters role="group" aria-label={t('projects.title')}>
        {GROUPS.map((name) => (
          <Filter key={name} type="button" aria-pressed={group === name} onClick={() => setGroup(name)}>
            {t(`projects.groups.${name}`)}
          </Filter>
        ))}
      </Filters>
      <Grid>
        {shown.map((project) => (
          <Featured key={project.id} project={project} />
        ))}
      </Grid>
    </StyledProjects>
  );
}

const StyledProjects = styled.section`
  max-width: 1080px;
  padding: 5rem 2rem;
  margin: 0 auto;
  @media (max-width: 620px) {
    padding: 4rem 1.25rem;
  }
`;

const Filters = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 2rem;
`;

const Filter = styled.button`
  padding: 0.7rem 1.1rem;
  font-size: 0.85rem;
  background: transparent;
  color: var(--color-header);
  border: 1px solid var(--color-line);
  &[aria-pressed='true'] {
    background: var(--color-main);
    border-color: var(--color-main);
    color: var(--color-second);
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 1.5rem;
`;

export default Projects;
