import { profile } from './profile';
import { educationList } from './education';
import { experienceList } from './experience';
import { projectsList } from './projects';
import { skillCategories } from './skills';
import { certificationsList } from './certifications';

export {
  profile as personalInfo,
  profile as aboutInfo,
  profile,
  educationList,
  experienceList as experience,
  projectsList as projects,
  skillCategories,
  certificationsList as certifications
};

export const expertise = [
  {
    id: "backend-ai",
    title: "Backend AI Engineering",
    description: "Designing intelligent backend services with machine learning capabilities.",
    tags: [
      "REST API development",
      "FastAPI and Flask",
      "Machine learning model integration",
      "AI inference services",
      "Authentication and authorization",
      "Relational and NoSQL databases",
      "WebSocket and real-time communication",
      "Data processing and reporting"
    ]
  },
  {
    id: "network",
    title: "Network Engineering",
    description: "Architecting reliable and secure communication infrastructures.",
    tags: [
      "Network fundamentals",
      "TCP/IP and routing concepts",
      "Linux server configuration",
      "Secure network services",
      "Network troubleshooting",
      "IoT communication",
      "MQTT",
      "Monitoring and connectivity analysis"
    ]
  },
  {
    id: "devops",
    title: "DevOps Engineering",
    description: "Streamlining development workflows and automated deployments.",
    tags: [
      "Docker",
      "Docker Compose",
      "Kubernetes fundamentals",
      "GitHub Actions",
      "Jenkins",
      "CI/CD pipelines",
      "Linux deployment",
      "Cloud-ready application architecture",
      "Prometheus and Grafana",
      "Environment and secret management"
    ]
  }
];
