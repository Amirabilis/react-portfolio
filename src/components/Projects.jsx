import React, { useState } from 'react';

const projectList = [
  {
    title: 'Streamer Rush',
    image: 'https://us.v-cdn.net/6029997/uploads/EPQENP9LX08H/predator-wallpaper-02-3840x2400-copy-282-29.jpg',
    description:
      'Streamer Rush is the first clicker game that I have created. The first clicker game created in unity using free assests. Inspired by the steam game needy streamer. Its a clicker game about helping a streamer gain higher number of followers in which you will use to buy better equipment to gain more faster.',
  },
  {
    title: 'Cleaner Rush',
    image: 'https://us.v-cdn.net/6029997/uploads/EPQENP9LX08H/predator-wallpaper-02-3840x2400-copy-282-29.jpg',
    description:
      'Cleaner Rush is a 2D platformer game created in unity by three students. Made in unity by a group of three students for their project. The game is about a College student that got shrunk and entered a miniature world in her bathroom after cleaning it. It is filled with insects and moving sludge that she needs to defeat in order to reach the portal and wake up.',
  },
  {
    title: 'One Way Trip Down',
    image: 'https://us.v-cdn.net/6029997/uploads/EPQENP9LX08H/predator-wallpaper-02-3840x2400-copy-282-29.jpg',
    description:
      'One Way Trip Down is a short horror text story game created in Twine. A simple text horror story made in twine about entering and exploring a small cave after getting stranded by the rain while climbing the mountain.',
  },
];

const Projects = () => {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const truncateText = (text, limit = 120) => {
    return text.length > limit ? text.slice(0, limit) + '...' : text;
  };

  return (
    <section className="projects-section">
      <h2 className="projects-heading">MY PROJECTS</h2>
      <div className="projects-grid">
        {projectList.map((project, index) => (
          <div className="project-card" key={index}>
            <img src={project.image} alt={project.title} className="project-image" />
            <h3 className="project-title">{project.title}</h3>
            <p className="project-description">
              {expandedIndex === index ? project.description : truncateText(project.description)}
            </p>
            <button
              className="learn-more-button"
              onClick={() =>
                setExpandedIndex(expandedIndex === index ? null : index)
              }
            >
              {expandedIndex === index ? 'Show Less' : 'Learn More'}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;

