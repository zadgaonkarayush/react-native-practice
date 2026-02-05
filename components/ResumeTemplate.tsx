import React from 'react';
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';

type ResumeData = {
  name: string;
  role: string;
  email: string;
  phone: string;
  location: string;
  summary: string;
  skills: string[];
  experience: {
    company: string;
    role: string;
    duration: string;
    description: string;
  }[];
  projects: {
    title: string;
    description: string;
    tech: string[];
  }[];
  education: {
    degree: string;
    institute: string;
    year: string;
  }[];
};

const ResumeTemplate = ({ data }: { data: ResumeData }) => {
  const { width } = useWindowDimensions();
  const isLargeScreen = width >= 768;

  return (
    <View style={styles.page}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.name}>{data.name}</Text>
        <Text style={styles.role}>{data.role}</Text>
        <Text style={styles.contact}>
          {data.email} | {data.phone} | {data.location}
        </Text>
      </View>

      {/* BODY */}
      <View
        style={[
          styles.body,
          { flexDirection: isLargeScreen ? 'row' : 'column' },
        ]}
      >
        {/* LEFT COLUMN */}
        <View style={[styles.left, isLargeScreen && styles.leftLarge]}>
          <Section title='Summary'>
            <Text style={styles.text}>{data.summary}</Text>
          </Section>

          <Section title='Skills'>
            <View style={styles.skillWrap}>
              {data.skills.map((skill, index) => (
                <Text key={index} style={styles.skill}>
                  {skill}
                </Text>
              ))}
            </View>
          </Section>
        </View>

        {/* RIGHT COLUMN */}
        <View style={styles.right}>
          <Section title='Experience'>
            {data.experience.map((exp, index) => (
              <View key={index} style={styles.block}>
                <Text style={styles.bold}>
                  {exp.role} – {exp.company}
                </Text>
                <Text style={styles.muted}>{exp.duration}</Text>
                <Text style={styles.text}>{exp.description}</Text>
              </View>
            ))}
          </Section>

          <Section title='Projects'>
            {data.projects.map((proj, index) => (
              <View key={index} style={styles.block}>
                <Text style={styles.bold}>{proj.title}</Text>
                <Text style={styles.text}>{proj.description}</Text>
                <Text style={styles.tech}>Tech: {proj.tech.join(', ')}</Text>
              </View>
            ))}
          </Section>

          <Section title='Education'>
            {data.education.map((edu, index) => (
              <View key={index} style={styles.block}>
                <Text style={styles.bold}>{edu.degree}</Text>
                <Text style={styles.text}>
                  {edu.institute} ({edu.year})
                </Text>
              </View>
            ))}
          </Section>
        </View>
      </View>
    </View>
  );
};

const Section = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>{title}</Text>
    {children}
  </View>
);

export default ResumeTemplate;
const styles = StyleSheet.create({
  page: {
    backgroundColor: '#fff',
    padding: 16,
  },
  header: {
    borderBottomWidth: 1,
    borderColor: '#ddd',
    paddingBottom: 10,
    marginBottom: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
  },
  role: {
    fontSize: 16,
    color: '#2563EB',
    marginTop: 2,
  },
  contact: {
    fontSize: 12,
    color: '#555',
    marginTop: 4,
  },
  body: {
    gap: 16,
  },
  left: {
    width: '100%',
  },
  leftLarge: {
    width: '35%',
  },
  right: {
    width: '100%',
    flex: 1,
  },
  section: {
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    borderBottomWidth: 1,
    borderColor: '#ddd',
    marginBottom: 6,
  },
  text: {
    fontSize: 12,
    color: '#333',
    lineHeight: 18,
  },
  bold: {
    fontSize: 13,
    fontWeight: '600',
  },
  muted: {
    fontSize: 11,
    color: '#777',
    marginBottom: 4,
  },
  block: {
    marginBottom: 10,
  },
  skillWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  skill: {
    fontSize: 11,
    backgroundColor: '#EEF2FF',
    color: '#1E3A8A',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  tech: {
    fontSize: 11,
    color: '#444',
    marginTop: 2,
  },
});
