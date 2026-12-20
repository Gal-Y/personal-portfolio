import React from 'react';

export default function ProjectImage({ project, illustration = false, alt = '' }) {
  if (illustration || !project.image) {
    return <div className={'print print-' + project.slug} aria-hidden="true"><span /></div>;
  }
  return <img src={project.image} loading="lazy" alt={alt} />;
}
