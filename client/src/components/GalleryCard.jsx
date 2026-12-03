import React from 'react';
import { Link } from 'react-router-dom';

export default function GalleryCard({ project }) {
  return (
    <Link className="g-card" to={`/stories/${project.slug}`}>
      <img src={project.coverImage} alt={project.title} loading="lazy" />
      {project.badge && (
        <div className="g-pub">
          <span className="g-pub-k">Herman Photography</span>
          <span className="g-pub-n">{project.badge}</span>
        </div>
      )}
      <div className="g-meta">
        <h4 className="g-name">{project.coupleNames}</h4>
        <h5 className="g-loc">{project.location}</h5>
      </div>
    </Link>
  );
}
