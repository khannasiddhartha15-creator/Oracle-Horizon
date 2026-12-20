import React from 'react'
import Hero from '../components/homepage/Hero'
import FeaturedOn from '../components/homepage/FeaturedOn'
import { CourseStats, EnrollmentLinks, StudentRatings } from '../components/homepage/HeroDetails'
import { Curriculum } from '../components/homepage/Curriculum'
import { Courses } from '../components/homepage/Courses'
import { Instructor } from '../components/homepage/Instructor'

const Home = () => {
  return (
    <div>
      <Hero/>
      <FeaturedOn/>
      <EnrollmentLinks/>
      <Courses/>
      <CourseStats/>
      <Curriculum/>
      <Instructor/>
      <StudentRatings/>
    </div>
  )
}

export default Home
