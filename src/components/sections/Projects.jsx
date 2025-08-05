import React from 'react';
import Container from '../ui/Container';
import Card from '../ui/Card';
import Button from '../common/Button';
import { projects } from '../../data/projects.js'; 



const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-gray-900">
      <Container>
        <h2 className="text-4xl font-bold text-center text-white mb-12">Projects</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="flex flex-col">
              <div className="flex-grow">
                <h3 className="text-2xl font-bold text-cyan-400 mb-2">{project.title}</h3>
                <p className="text-gray-400 mb-4">{project.technologies}</p>
                <p className="text-gray-300">{project.description}</p>
                
              </div>
         
               <div className='mt-6 cursor-pointer  '>
                <Button href={project.github} target="_blank" rel="noopener noreferrer" className="mt-4">
                  View on GitHub
                </Button>
               </div>

            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Projects;