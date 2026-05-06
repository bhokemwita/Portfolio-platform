import React, { useState } from 'react';
import './AddProjectForm.css';

const AddProjectForm = ({ onAddProject }) => {
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    image: '',
    description: '',
    tags: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      onAddProject(formData);
      setFormData({
        title: '',
        category: '',
        image: '',
        description: '',
        tags: ''
      });
      setIsSubmitting(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }, 500);
  };

  return (
    <section id="add-project" className="add-project-section">
      <div className="section-header">
        <h2>Add New Project</h2>
        <p>Share your creative work with the world</p>
      </div>
      
      {showSuccess && (
        <div className="success-message">
          ✅ Project added successfully!
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="project-form">
        <div className="form-group">
          <label htmlFor="title">Project Title *</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            placeholder="e.g., Brand Identity Design"
          />
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="category">Category *</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="">Select Category</option>
              <option value="Branding">Branding</option>
              <option value="UI/UX">UI/UX</option>
              <option value="Web Design">Web Design</option>
              <option value="Marketing">Marketing</option>
              <option value="3D Design">3D Design</option>
            </select>
          </div>
          
          <div className="form-group">
            <label htmlFor="image">Image URL *</label>
            <input
              type="url"
              id="image"
              name="image"
              value={formData.image}
              onChange={handleChange}
              required
              placeholder="https://example.com/image.jpg"
            />
          </div>
        </div>
        
        <div className="form-group">
          <label htmlFor="description">Description *</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            rows="4"
            placeholder="Describe your project..."
          ></textarea>
        </div>
        
        <div className="form-group">
          <label htmlFor="tags">Tags (comma-separated) *</label>
          <input
            type="text"
            id="tags"
            name="tags"
            value={formData.tags}
            onChange={handleChange}
            required
            placeholder="e.g., Branding, Logo Design, Identity"
          />
        </div>
        
        <button 
          type="submit" 
          className="submit-btn"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Adding Project...' : '✨ Add Project'}
        </button>
      </form>
    </section>
  );
};

export default AddProjectForm;