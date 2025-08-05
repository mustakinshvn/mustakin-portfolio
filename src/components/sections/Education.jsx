import React from 'react';
import Container from '../ui/Container';
import Card from '../ui/Card';

const Education = () => {
  return (
    <section id="education" className="py-20 bg-gray-900">
      <Container>
        <h2 className="text-4xl font-bold text-center text-white mb-12">Education</h2>
        <Card>
          <div className="flex justify-between items-start">
            <h3 className="text-2xl font-bold text-cyan-400">B.Sc. in Software Engineering</h3>
            <p className="text-gray-400 font-semibold">2022 – Present</p>
          </div>
          <p className="text-lg text-gray-200 mt-2">Shahjalal University of Science and Technology (SUST), Sylhet, Bangladesh</p>
          <p className="mt-4 text-gray-300">
            <span className="font-semibold">Relevant Coursework:</span> Data Structures & Algorithms, Database Management Systems, Object-Oriented Programming, Design Patterns, Web Technologies, Operating Systems, Deep Learning and Neural Networks
          </p>
        </Card>
      </Container>
    </section>
  );
};

export default Education;