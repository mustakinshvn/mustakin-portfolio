
import React from 'react';
import Container from '../ui/Container';
import Card from '../ui/Card';

const Leadership = () => {
  return (
    <section id="leadership" className="py-20 bg-gray-800">
      <Container>
        <h2 className="text-4xl font-bold text-center text-white mb-12">Leadership Experience</h2>
        <Card>
          <div className="flex justify-between items-start">
            <h3 className="text-2xl font-bold text-cyan-400">General Secretary, SWE Society</h3>
            <p className="text-gray-400 font-semibold">July 2025 – Present</p>
          </div>
          <p className="text-lg text-gray-200 mt-2">Shahjalal University of Science and Technology</p>
          <p className="mt-4 text-gray-300">
            Elected to lead society operations, organizing technical workshops and fostering a collaborative environment to enhance members' software development skills. Responsible for coordinating society events and facilitating knowledge sharing among students.
          </p>
        </Card>
      </Container>
    </section>
  );
};

export default Leadership;