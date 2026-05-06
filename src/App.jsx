import React, { useState } from 'react';
import Header from './components/header';
import Hero from './components/hero';
import ProjectList from './components/projectlist';
import AddProjectForm from './components/AddProjectForm';
import Footer from './components/Footer';
import './App.css';

const initialProjects = [
  {
    id: 1,
    title: "Brand Identity Design",
    category: "Branding",
    image: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=500",
    description: "Complete brand identity for a modern tech startup including logo, color palette, and typography.",
    tags: ["Branding", "Logo Design", "Identity"]
  },
  {
    id: 2,
    title: "Mobile App UI/UX",
    category: "UI/UX",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500",
    description: "User interface and experience design for a fitness tracking mobile application.",
    tags: ["UI Design", "UX Design", "Mobile"]
  },
  {
    id: 3,
    title: "E-commerce Website",
    category: "Web Design",
    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=500",
    description: "Full e-commerce platform with modern design and seamless checkout experience.",
    tags: ["Web Design", "E-commerce", "Responsive"]
  },
  {
    id: 4,
    title: "Social Media Campaign",
    category: "Marketing",
    image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=500",
    description: "Creative social media campaign that increased engagement by 200%.",
    tags: ["Social Media", "Marketing", "Content"]
  },
  {
    id: 5,
    title: "3D Product Visualization",
    category: "3D Design",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500",
    description: "Stunning 3D product renderings for a luxury goods brand.",
    tags: ["3D Design", "Product", "Animation"]
  },
  {
    id: 6,
    title: "Corporate Website Redesign",
    category: "Web Design",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500",
    description: "Complete redesign of corporate website with improved UX and modern aesthetics.",
    tags: ["Web Design", "Corporate", "Redesign"]
  }
];

function App() {
  const [projects, setProjects] = useState(initialProjects);
  const [searchTerm, setSearchTerm] = useState('');

  const addProject = (newProject) => {
    const projectWithId = {
      ...newProject,
      id: projects.length + 1,
      tags: newProject.tags.split(',').map(tag => tag.trim())
    };
    setProjects([projectWithId, ...projects]);
  };

  const filteredProjects = projects.filter(project =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="app">
      <Header />
      <Hero />
      <main className="main-content">
        <div className="container">
          <ProjectList 
            projects={filteredProjects}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
          />
          <AddProjectForm onAddProject={addProject} />
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;