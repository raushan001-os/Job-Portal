const path = require('path');
const dotenv = require('dotenv');
const connectDB = require('./db');
const User = require('../models/User');
const Job = require('../models/Job');

dotenv.config();
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const seedSampleData = async ({ force = false } = {}) => {
  const userCount = await User.countDocuments();
  const jobCount = await Job.countDocuments();

  if (!force && (userCount > 0 || jobCount > 0)) {
    return { seeded: false };
  }

  let recruiter = await User.findOne({ email: 'recruiter@example.com' });
  if (!recruiter) {
    recruiter = await User.create({
      name: 'Priya Sharma',
      email: 'recruiter@example.com',
      password: 'password123',
      role: 'recruiter',
      company: 'TechNova Solutions',
      location: 'Bengaluru',
      phone: '+91 9876543210',
      bio: 'Technical Recruiter hiring full-stack and software engineering talent.'
    });
  }

  let seeker = await User.findOne({ email: 'seeker@example.com' });
  if (!seeker) {
    seeker = await User.create({
      name: 'Rahul Verma',
      email: 'seeker@example.com',
      password: 'password123',
      role: 'jobseeker',
      location: 'Pune',
      phone: '+91 9123456780',
      experience: 'Fresher (0-1 years)',
      skills: ['JavaScript', 'React', 'Node.js', 'MongoDB'],
      resumeLink: 'https://example.com/resume/rahul-verma.pdf',
      bio: 'B.Tech CSE graduate passionate about building MERN stack web applications.'
    });
  }

  if (jobCount === 0) {
    const sampleJobs = [
      {
        title: 'MERN Stack Developer',
        company: 'TechNova Solutions',
        location: 'Bengaluru',
        jobType: 'Full-time',
        salary: '6 - 9 LPA',
        experience: '1-2 years',
        skills: ['MongoDB', 'Express.js', 'React', 'Node.js'],
        description:
          'We are looking for a MERN Stack Developer to build and maintain scalable web applications, REST APIs, and responsive user interfaces.',
        requirements:
          'B.Tech/B.E. in CSE or related field, strong knowledge of JavaScript, React, Node.js, Express.js, and MongoDB.',
        recruiter: recruiter._id
      },
      {
        title: 'Frontend React Developer',
        company: 'PixelCraft Labs',
        location: 'Remote',
        jobType: 'Remote',
        salary: '5 - 7 LPA',
        experience: '0-2 years',
        skills: ['React', 'JavaScript', 'HTML', 'CSS', 'REST API'],
        description:
          'Join our frontend team to create clean, accessible, and responsive web dashboards using React and modern CSS.',
        requirements:
          'Good understanding of React hooks, React Router, Axios, and responsive web design principles.',
        recruiter: recruiter._id
      },
      {
        title: 'Node.js Backend Intern',
        company: 'CloudBridge Systems',
        location: 'Hyderabad',
        jobType: 'Internship',
        salary: '15,000 - 20,000 / month',
        experience: 'Fresher',
        skills: ['Node.js', 'Express.js', 'MongoDB', 'JWT'],
        description:
          '6-month internship for final-year students or fresh graduates to work on RESTful backend APIs and database schemas.',
        requirements:
          'Basic knowledge of Node.js, Express, MongoDB, Git, and REST API concepts.',
        recruiter: recruiter._id
      },
      {
        title: 'Junior Software Engineer',
        company: 'FinEdge Analytics',
        location: 'Pune',
        jobType: 'Full-time',
        salary: '4.5 - 6.5 LPA',
        experience: '0-1 years',
        skills: ['JavaScript', 'SQL', 'Node.js', 'Git'],
        description:
          'Work closely with senior engineers to develop internal tools, data workflows, and customer-facing web portals.',
        requirements:
          'Strong problem-solving skills, DSA fundamentals, and familiarity with web technologies.',
        recruiter: recruiter._id
      },
      {
        title: 'Full Stack Web Developer (Part-time)',
        company: 'EduSpark Digital',
        location: 'Delhi NCR',
        jobType: 'Part-time',
        salary: '25,000 - 35,000 / month',
        experience: '1-3 years',
        skills: ['React', 'Node.js', 'MongoDB', 'Bootstrap'],
        description:
          'Maintain and add new features to our online learning portal and student dashboard on a flexible part-time schedule.',
        requirements:
          'Hands-on experience with React, Express.js, and MongoDB.',
        recruiter: recruiter._id
      },
      {
        title: 'QA & API Testing Engineer',
        company: 'TechNova Solutions',
        location: 'Chennai',
        jobType: 'Contract',
        salary: '4 - 6 LPA',
        experience: '1-2 years',
        skills: ['Postman', 'REST API', 'JavaScript', 'Manual Testing'],
        description:
          'Design and execute test cases for web applications and REST APIs to ensure high software quality before releases.',
        requirements:
          'Experience with API testing in Postman, bug tracking, and basic JavaScript.',
        recruiter: recruiter._id
      }
    ];

    await Job.insertMany(sampleJobs);
  }

  return { seeded: true };
};

if (require.main === module) {
  (async () => {
    try {
      await connectDB();
      const result = await seedSampleData({ force: true });
      console.log(result.seeded ? 'Sample data seeded successfully.' : 'Database already has data.');
      process.exit(0);
    } catch (error) {
      console.error('Error seeding database:', error.message);
      process.exit(1);
    }
  })();
}

module.exports = seedSampleData;
