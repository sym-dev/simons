import React from 'react'

const Jobs = () => {
    const experiences = [
  {
    id: 1,
    period: "July 2023 – Present",
    title: "Customer Service / Support Attendant",
    company: "Icon Printers",
    location: "Nairobi, KE",
    description:
      "Handled user questions about software, hardware, and network issues via email, phone, and in person. Diagnosed and resolved IT problems including connectivity, login errors, and printer malfunctions. Logged issues and user feedback to improve future support.",
  },
  {
    id: 2,
    period: "May – June 2023",
    title: "Coding AI Trainer",
    company: "Remotasks US",
    location: "Remote (Upwork Contract)",
    description:
      "Curated and reviewed web development, Python, and SQL code snippets for clarity and correctness. Created coding challenges to train AI models on real-world problems. Tested and scored AI-generated responses to assess accuracy, relevance, and efficiency.",
  },
  {
    id: 3,
    period: "July – Sept 2021",
    title: "Software Engineer Intern",
    company: "Uasin Gishu County ICT Department",
    location: "Uasin Gishu, KE",
    description:
      "Collaborated with a team to develop and maintain software solutions for the county's ICT infrastructure. Built web-based applications using Angular.js and JavaScript. Utilized Git for version control and seamless team collaboration.",
  },
  {
    id: 4,
    period: "Sept 2019 – Mar 2023",
    title: "Software Engineering Trainee",
    company: "Kirinyaga University",
    location: "Kirinyaga, KE",
    description:
      "Designed, coded, and debugged software applications in Java, Python, and C++. Developed front-end interfaces with HTML, CSS, JavaScript, and React. Managed databases with SQL and used Git for version control across all projects.",
  },
];

  // ERROR FIXED #1: Main component was missing a return statement and proper JSX rendering
  // The component needs to map through experiences and render each one
  return (
    <div
      id="jobs"
      style={{
        padding: "40px 16px",
        borderBottom: "1px solid #e5e7eb"
      }}
    >
      {experiences.map((experience, index) => (
        <ExperienceItem
          key={experience.id}
          period={experience.period}
          title={experience.title}
          company={experience.company}
          location={experience.location}
          description={experience.description}
          isLast={index === experiences.length - 1}
        />
      ))}
    </div>
  );
};

// ERROR FIXED #2: SubComponent - properly defined as a separate function
// Renders individual experience timeline items
function ExperienceItem({ period, title, company, location, description, isLast }) {
  return (
    <>
    
    <div className="p-8"
      style={{
        display: "grid",
        gridTemplateColumns: "140px 1fr",
        paddingBottom: isLast ? "0" : "12px",
      }}
    >
       
      <span
        style={{
          fontSize: "13px",
          color: "#6b7280",
          paddingTop: "2px",
        }}
      >
        {period}
      </span>

      <div
        style={{
          borderLeft: "1.5px solid #d1d5db",
          paddingLeft: "20px",
        }}
      >
        <p
          style={{
            margin: "0 0 3px 0",
            fontWeight: "600",
            fontSize: "15px",
            color: "#111827",
            letterSpacing: "-0.01em",
          }}
        >
          {title}
        </p>
        <p
          style={{
            margin: "0 0 10px 0",
            fontSize: "13px",
            color: "#6b7280",
          }}
        >
          {company} · {location}
        </p>
        <p
          style={{
            margin: "0",
            fontSize: "13.5px",
            color: "#374151",
            lineHeight: "1.65",
          }}
        >
          {description}
        </p>
      </div>
    </div>
   </>
  );
}

// ERROR FIXED #3: Export default used lowercase 'jobs' instead of the component name 'Jobs'
// Component names should be PascalCase and match the exported function
export default Jobs
