import React from 'react';
import Container from '../ui/Container';
import Badge from '../ui/Badge';
import { skills } from '../../data/skills.js'; // <-- FIX IS HERE

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-gray-800">
      <Container>
        <h2 className="text-4xl font-bold text-center text-white mb-12">Technical Skills</h2>
        <div className="flex flex-wrap justify-center gap-4">
          {skills.map((skill, index) => (
            <Badge key={index}>{skill}</Badge>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Skills;