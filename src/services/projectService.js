class ProjectService {
  constructor() {
    this.projects = [];
  }

  async createProject(name, path, template = 'empty') {
    const project = {
      id: Date.now(),
      name,
      path,
      template,
      files: [],
      settings: {
        compilerPath: '/usr/bin/olchiki',
        buildOutput: 'dist',
      },
      createdAt: new Date(),
    };
    this.projects.push(project);
    return project;
  }

  async openProject(projectPath) {
    try {
      // In a real implementation, this would load project configuration
      return {
        name: projectPath.split('/').pop(),
        path: projectPath,
        files: [],
      };
    } catch (error) {
      throw new Error(`Failed to open project: ${error.message}`);
    }
  }

  async saveProject(project) {
    try {
      const existingProject = this.projects.find((p) => p.id === project.id);
      if (existingProject) {
        Object.assign(existingProject, project);
      }
      return { success: true, message: 'Project saved successfully' };
    } catch (error) {
      throw new Error(`Failed to save project: ${error.message}`);
    }
  }

  async getRecentProjects() {
    return this.projects.sort((a, b) => b.createdAt - a.createdAt).slice(0, 10);
  }

  async getProjectSettings(projectId) {
    const project = this.projects.find((p) => p.id === projectId);
    return project?.settings || {};
  }

  async updateProjectSettings(projectId, settings) {
    const project = this.projects.find((p) => p.id === projectId);
    if (project) {
      project.settings = { ...project.settings, ...settings };
    }
    return { success: true };
  }
}

export default new ProjectService();
