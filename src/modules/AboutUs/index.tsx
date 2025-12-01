// import React from 'react'
import Growth from "./components/Growth"
import MissionVision from "./components/Mission&Vision"
import StorySection from "./components/Story"
import CoreValue from "./components/CoreValue"
import TeamsSection from "./components/Teams"

const AboutUs = () => {
  return (
    <div className="flex flex-col min-h-screen  scroll-smooth">
      <div id="aboutus"><Growth/></div>
      <div id="mission-vision"><MissionVision/></div>
      <StorySection/>
      <CoreValue/>
      <TeamsSection/>
    </div>
  )
}

export default AboutUs