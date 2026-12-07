import React from 'react';
import Banner from './components/Banner';
import About from './components/About';
import Service from './components/Service';
import Project from './components/Project';
import {
  ProcessSection,
  TeamSection,
  ProjectCommitmentSection,
  SolarCallToAction,
} from './components/HomeJourney';

export default function HomePage() {
  return (
    <main className="home-reference-layout">
      <Banner />
      <About />
      <Service />
      <Project />
      <ProcessSection />
      <TeamSection />
      <ProjectCommitmentSection />
      <SolarCallToAction />
    </main>
  );
}
