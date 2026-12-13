import React from "react";
import { Github, Folder, Globe } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "Safar Sathi",
      description: [
        "Building a full-stack missed-train rescue web app with real-time updates that scans upcoming stations in sequence to find where a passenger can still board before the ticket is cancelled as a no-show.",
      ],
      tags: [
        "React",
        "Tailwind CSS",
        "Node.js",
        "Express.js",
        "Socket.io"
      ],
      category: "Full Stack",
      link: "https://github.com/iharish17/Safar_Sathi",
      live: "https://safar-sathi-xi.vercel.app",
    },
    {
      title: "RAG Documentation System",
      description: [
        "Built  an  LLM-powered,  document-grounded  chatbot  using  retrieval-augmented  generation:  users  upload  documents  and  receive accurate answers grounded in retrieved source passages.",
        "Implemented  the  full  pipeline:  document  processing,  chunking,  embeddings,  vector  similarity  search,  and  context-aware  LLM generation.",
      ],
      tags: [
        "Python",
        "Flask",
        "HTML",
        "Langchain",
        "VectorDB",
        "Gemini",
        "CSS",

        "Deep Learning",
      ],
      category: "AI/ML",
      link: "https://github.com/iharish17/Document_RAG",
    },
    {
      title: "Face & Gender Detection System",
      description: [
        "Developed a computer vision application to detect faces and predict gender from images and live webcam feed.",
        "Utilized deep learning–based face detection models for accurate classification.",
      ],
      tags: [
        "Python",
        "Flask",
        "NumPy",
        "OpenCV",
        "HTML",
        "CSS",
        "Deep Learning",
      ],
      category: "AI/ML",
      link: "https://github.com/iharish17/Face_Detection",
    },
    {
      title: "YOLOv8 Object Detection System",
      description: [
        "Built an object detection application supporting image uploads and real-time webcam detection.",
        "Implemented YOLOv8 for fast and accurate multi-object recognition.",
        "Achieved reliable inference performance for detecting people and common objects.",
      ],
      tags: ["Python", "Flask", "YOLOv8", "OpenCV", "Computer Vision"],
      category: "AI/ML",
      link: "https://github.com/iharish17/Object_Detection",
    },
  ];

  return (
    <section id="projects" className="py-24 px-6 glass-section">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Featured <span className="text-emerald-400">Projects</span>
        </h2>
        <div className="w-20 h-1 bg-emerald-400 mx-auto mb-16"></div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="portfolio-card reveal-card overflow-hidden group"
              style={{ "--reveal-delay": `${index * 90}ms` }}
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center">
                    <div className="p-2 bg-emerald-500/10 rounded-lg group-hover:bg-emerald-500/20 transition-all duration-300">
                      <Folder className="text-emerald-400" size={24} />
                    </div>
                    <span className="ml-3 px-3 py-1 bg-slate-800 text-emerald-400 rounded-full text-xs font-medium">
                      {project.category}
                    </span>
                  </div>

                  {/* ✅ Icons Section */}
                  <div className="flex gap-3">
                    {/* GitHub Link */}
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 text-gray-400 hover:text-emerald-400 transition-colors duration-300"
                        title="GitHub Repo"
                      >
                        <Github size={20} />
                      </a>
                    )}

                    {/* Live Link */}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 text-gray-400 hover:text-emerald-400 transition-colors duration-300"
                        title="Live Demo"
                      >
                        <Globe size={20} />
                      </a>
                    )}
                  </div>
                </div>

                <h3 className="text-xl font-semibold mb-3 group-hover:text-emerald-400 transition-colors duration-300">
                  {project.title}
                </h3>

                {/* FIX: description is array so map it */}
                <ul className="text-gray-400 mb-6 leading-relaxed list-disc pl-5 space-y-2">
                  {project.description.map((line, idx) => (
                    <li key={idx}>{line}</li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-slate-800 text-gray-400 rounded-lg text-sm font-medium hover:bg-emerald-500/20 hover:text-emerald-400
                      transition"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
