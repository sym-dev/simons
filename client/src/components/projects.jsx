import React from 'react';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "Tour & laugh ",
      description: "A tour website with intend to showcase the beauty of kenya.",
      language: "JavaScript",
      icon: "📊",
      repoLink: "https://github.com/sym-dev/React-project",
      liveLink: "https://github.com/sym-dev/React-project"
    },
    {
      id: 2,
      title: "Sales E-commerce",
      description: "An E-commerce products order and checkout system.",
      language: "PHP",
      icon: "📱",
      repoLink: "https://github.com/sym-dev/Full-products-web",
      liveLink: "https://github.com/sym-dev/Full-products-web"
    },
    {
      id: 3,
      title: "Student portal",
      description: "A student attachment portal in angular and firebase.created during my internship period.",
      language: "Angular.js",
      icon: "🔒",
      repoLink: "http://github.com/sym-dev/student-attachment-portal",
      liveLink: "http://github.com/sym-dev/student-attachment-portal"
    },
    {
      id: 4,
      title: "An Invoice generating app",
      description: "An invoice genrating small spftware in C programming.",
      language: "C program",
      icon: "🗄️",
      repoLink: "https://github.com/sym-dev/C-application",
      liveLink: "https://github.com/sym-dev/C-application"
    }
  ];

  const getLanguageColor = (language) => {
    const colors = {
      Go: "#00ADD8",
      TypeScript: "#3178C6",
      "Node.js": "#339933",
      Python: "#3776AB"
    };
    return colors[language] || "#6366f1";
  };

  return (
    <div
      style={{
        padding: "40px 16px",
        borderBottom: "1px solid #e5e7eb",
        "@media (min-width: 768px)": {
          padding: "40px 24px"
        },
        "@media (min-width: 1024px)": {
          padding: "40px 32px"
        }
      }}
    >
      {/* Header Section */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "32px",
          flexWrap: "wrap",
          gap: "16px"
        }}
      >
        <h2
          style={{
            fontSize: "clamp(20px, 5vw, 24px)",
            fontWeight: "700",
            margin: "0",
            color: "#111827"
          }}
        >
          Featured projects
        </h2>
        <a
          href="https://github.com/sym-dev"
          style={{
            fontSize: "14px",
            color: "#3b82f6",
            textDecoration: "none",
            fontWeight: "500",
            whiteSpace: "nowrap"
          }}
        >
          View all →
        </a>
      </div>

      {/* Projects Grid - Fully Responsive Flex */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          justifyContent: "space-between"
        }}
      >
      {projects.map((project) => (
          <ProjectCard key={project.id} project={project} languageColor={getLanguageColor(project.language)} />
        ))}
      </div>
    </div>
  );
};

// Individual Project Card Component - Flexible
function ProjectCard({ project, languageColor }) {
  return (
    <div
      style={{
        flex: "1 1 calc(50% - 10px)",
        minWidth: "280px",
        maxWidth: "100%",
        border: "1px solid #e5e7eb",
        borderRadius: "8px",
        overflow: "hidden",
        backgroundColor: "#f9fafb",
        transition: "all 0.3s ease",
        display: "flex",
        flexDirection: "column",
        cursor: "pointer"
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = "#f3f4f6";
        e.currentTarget.style.borderColor = "#d1d5db";
        e.currentTarget.style.transform = "translateY(-2px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = "#f9fafb";
        e.currentTarget.style.borderColor = "#e5e7eb";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      {/* Icon Section - Responsive */}
      <div
        style={{
          padding: "clamp(30px, 8vw, 40px) clamp(16px, 5vw, 20px)",
          backgroundColor: "#f0f1f3",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: "clamp(36px, 10vw, 48px)",
          borderBottom: "1px solid #e5e7eb"
        }}
      >
        {project.icon}
      </div>

      {/* Content Section - Responsive */}
      <div
        style={{
          padding: "clamp(16px, 4vw, 20px)",
          flex: 1,
          display: "flex",
          flexDirection: "column"
        }}
      >
        {/* Title */}
        <h3
          style={{
            fontSize: "clamp(14px, 3vw, 16px)",
            fontWeight: "600",
            margin: "0 0 8px 0",
            color: "#111827",
            wordBreak: "break-word"
          }}
        >
          {project.title}
        </h3>

        {/* Description */}
        <p
          style={{
            fontSize: "clamp(12px, 2.5vw, 13px)",
            color: "#6b7280",
            margin: "0 0 16px 0",
            lineHeight: "1.5",
            flex: 1
          }}
        >
          {project.description}
        </p>

        {/* Footer with Language and Actions - Responsive */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "12px",
            borderTop: "1px solid #e5e7eb",
            paddingTop: "12px",
            flexWrap: "wrap"
          }}
        >
          {/* Language Tag */}
          <span
            style={{
              fontSize: "clamp(11px, 2vw, 12px)",
              padding: "4px 10px",
              backgroundColor: "#dbeafe",
              color: languageColor,
              borderRadius: "4px",
              fontWeight: "500",
              whiteSpace: "nowrap"
            }}
          >
            {project.language}
          </span>

          {/* Action Icons */}
          <div style={{ display: "flex", gap: "8px" }}>
            <a
              href={project.repoLink}
              title="Copy repo link"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "24px",
                height: "24px",
                cursor: "pointer",
                color: "#6b7280",
                textDecoration: "none",
                fontSize: "14px",
                borderRadius: "4px",
                transition: "all 0.2s ease"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#111827";
                e.currentTarget.style.backgroundColor = "#e5e7eb";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "#6b7280";
                e.currentTarget.style.backgroundColor = "transparent";
              }}
            >
              📋
            </a>
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              title="Open repository"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "24px",
                height: "24px",
                cursor: "pointer",
                color: "#6b7280",
                textDecoration: "none",
                fontSize: "14px",
                borderRadius: "4px",
                transition: "all 0.2s ease"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#111827";
                e.currentTarget.style.backgroundColor = "#e5e7eb";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "#6b7280";
                e.currentTarget.style.backgroundColor = "transparent";
              }}
            >
              🔗
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Projects;
