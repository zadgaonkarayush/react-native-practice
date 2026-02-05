import { StyleSheet } from 'react-native';

import ResumeTemplate from '@/components/ResumeTemplate';
import { SafeAreaView } from 'react-native-safe-area-context';
export const resumeDummyData = {
  name: 'Ayush Zadgaonkar',
  role: 'Software Developer',
  email: 'ayush.zadgaonkar@email.com',
  phone: '+91 98765 43210',
  location: 'Pune, India',

  summary:
    'Software Developer with experience in building scalable web and mobile applications using React, React Native, and Node.js. Strong understanding of REST APIs, performance optimization, and clean architecture. Seeking to contribute to a growth-oriented organization.',

  skills: [
    'JavaScript',
    'TypeScript',
    'React',
    'React Native',
    'Expo',
    'Node.js',
    'Express.js',
    'MySQL',
    'MongoDB',
    'REST APIs',
    'Git',
    'HTML',
    'CSS',
  ],

  experience: [
    {
      company: 'ABC Technologies Pvt. Ltd.',
      role: 'Software Developer',
      duration: 'Jul 2023 – Present',
      description:
        'Developed and maintained mobile applications using React Native and Expo. Integrated REST APIs, implemented reusable components, and optimized performance by reducing unnecessary re-renders.',
    },
    {
      company: 'XYZ Solutions',
      role: 'Junior Software Engineer',
      duration: 'Jan 2022 – Jun 2023',
      description:
        'Worked on web applications using React and Node.js. Built dashboards, handled API integrations, and collaborated with cross-functional teams to deliver features on time.',
    },
  ],

  projects: [
    {
      title: 'Resume Builder Mobile App',
      description:
        'Developed a cross-platform resume builder application using Expo and React Native with multiple templates and PDF export functionality.',
      tech: ['React Native', 'Expo', 'TypeScript'],
    },
    {
      title: 'Plant Tracking Application',
      description:
        'Created a MERN stack application to track plants with features like authentication, image uploads, and location-based plant discovery.',
      tech: ['React', 'Node.js', 'MySQL'],
    },
  ],

  education: [
    {
      degree: 'Bachelor of Engineering in Computer Science',
      institute: 'Sanmati Engineering College, Washim',
      year: '2019 – 2023',
    },
  ],
};

export default function TabTwoScreen() {
  return (
    <SafeAreaView>
      <ResumeTemplate data={resumeDummyData} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#808080',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
  },
});
