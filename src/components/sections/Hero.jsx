import React from 'react';
import { TypeAnimation } from 'react-type-animation';
import Button from '../common/Button';

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center bg-gray-900 text-white">
      <div className="container mx-auto text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4">Md. Mustakin Ebne Mazid</h1>
        <TypeAnimation
          sequence={[
            'Software Engineering Undergraduate',
            2000,
            'Full-Stack Developer',
            2000,
            'Problem Solver',
            2000,
          ]}
          wrapper="h2"
          speed={50}
          className="text-2xl md:text-4xl text-cyan-400 mb-8"
          repeat={Infinity}
        />
        <p className="max-w-2xl mx-auto mb-8 text-gray-300">
          Results-driven Software Engineering undergraduate with expertise in full-stack development and object-oriented programming. Proven ability to design and implement scalable solutions through multiple projects. Seeking to leverage strong problem-solving skills and technical proficiency in a challenging software engineering role.
        </p>
        <Button href="mailto:mustakinshvn@gmail.com">Contact Me</Button>
      </div>
    </section>
  );
};

export default Hero;