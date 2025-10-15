'use client';

import { Github, Calendar, Code } from 'lucide-react';

interface Project {
  id: string;
  name: string;
  description: string;
  deployedContracts: number;
  lastDeployment: string;
  githubRepo: string;
}

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="bg-gray-800 rounded-lg p-6 hover:bg-gray-750 transition-colors border border-gray-700 hover:border-purple-500 hover:border-opacity-30">
      <h4 className="text-xl font-bold text-white mb-2">{project.name}</h4>
      <p className="text-gray-400 mb-4 text-sm">{project.description}</p>
      
      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-gray-300 text-sm">
          <Code className="w-4 h-4 text-purple-400" />
          <span>{project.deployedContracts} contracts deployed</span>
        </div>
        <div className="flex items-center gap-2 text-gray-300 text-sm">
          <Calendar className="w-4 h-4 text-blue-400" />
          <span>Last deployment: {new Date(project.lastDeployment).toLocaleDateString()}</span>
        </div>
      </div>

      <a
        href={project.githubRepo}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors text-sm"
      >
        <Github className="w-4 h-4" />
        <span>View Repository</span>
      </a>
    </div>
  );
}
