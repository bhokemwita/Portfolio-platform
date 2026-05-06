import React from 'react';
import ProjectCard from './ProjectCard';
import './ProjectList.css';

const ProjectList = ({ projects, searchTerm, setSearchTerm }) => {
  return (
    <section id="projects" className="projects-section">
      <div className="section-header">
        <h2>Our Creative Works</h2>
        <p>Explore our portfolio of innovative projects</p>
      </div>
      
      <div className="search-container">
        <input
          type="text"
          placeholder="🔍 Search by title, category, or tags..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        {searchTerm && (
          <button 
            className="clear-search"
            onClick={() => setSearchTerm('')}
          >
            ✕
          </button>
        )}
      </div>
      
      <div className="projects-stats">
        <span>Found {projects.length} project{projects.length !== 1 ? 's' : ''}</span>
      </div>
      
      {projects.length === 0 ? (
        <div className="no-results">
          <p>No projects match your search. Try a different keyword!</p>
        </div>
      ) : (
        <div className="projects-grid">
          {projects.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </section>
  );
};

export default ProjectList;