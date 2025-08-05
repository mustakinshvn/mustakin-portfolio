import React from 'react';
import Container from '../ui/Container';
import profilePhoto from '../../assets/profile.jpg'; // Adjust the path as necessary

const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-800">
      <Container>
        <h2 className="text-4xl font-bold text-center text-white mb-12">About Me</h2>
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/3 mb-8 md:mb-0">
            <img src={profilePhoto} alt="Md. Mustakin Ebne Mazid" className="rounded-full shadow-lg mx-auto" />
          </div>
          <div className="md:w-2/3 md:pl-12 text-gray-300">
            <p className="mb-4">
              I am a passionate and driven software engineering undergraduate at Shahjalal University of Science and Technology (SUST). My journey in technology is fueled by a desire to solve complex problems and build efficient, scalable software solutions.
            </p>
            <p className="mb-4">
              With a strong foundation in computer science principles and hands-on experience in full-stack development, I enjoy turning ideas into reality. I am proficient in a variety of technologies and always eager to learn more.
            </p>
            <p>
              When I'm not coding, I enjoy participating in competitive programming, collaborating on projects, and contributing to the tech community.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default About;