import Project from "../models/project.model.js";
import User from "../models/user.model.js";

//  Create a new project
export const createProject = async (req, res) => {
  try {
    const { name, description, deadline, members, projectManager } = req.body;

    // Validate project manager if provided
    let finalProjectManager = req.user._id; // Default to creator
    
    if (projectManager) {
      const manager = await User.findById(projectManager);
      if (!manager || manager.role !== "ProjectManager") {
        return res.status(400).json({ message: "Invalid project manager" });
      }
      finalProjectManager = projectManager;
    } else if (req.user.role === "ProjectManager") {
      // If creator is a ProjectManager, use them as the project manager
      finalProjectManager = req.user._id;
    } else {
      // If admin doesn't select a project manager, we need to find one or create a default
      const defaultManager = await User.findOne({ role: "ProjectManager" });
      if (defaultManager) {
        finalProjectManager = defaultManager._id;
      }
      // If no ProjectManager exists, we'll use the admin but this should be handled in the frontend
    }

    const project = await Project.create({
      name,
      description,
      deadline,
      members,
      projectManager: finalProjectManager,
      createdBy: req.user._id,
    });

    // Populate the project manager field
    await project.populate("projectManager", "name email role");

    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all projects
export const getProjects = async (req, res) => {
  try {
    let projects;

    if (req.user.role === "Developer") {
      // Developer: only see projects they are part of
      projects = await Project.find({ members: req.user._id })
        .populate("members", "name email role")
        .populate("projectManager", "name email role")
        .populate("createdBy", "name email role");
    } else if (req.user.role === "ProjectManager") {
      // ProjectManager: only see projects they manage
      projects = await Project.find({ projectManager: req.user._id })
        .populate("members", "name email role")
        .populate("projectManager", "name email role")
        .populate("createdBy", "name email role");
    } else {
      // Admin: see all projects
      projects = await Project.find()
        .populate("members", "name email role")
        .populate("projectManager", "name email role")
        .populate("createdBy", "name email role");
    }

    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single project
export const getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate("members", "name email role")
      .populate("projectManager", "name email role")
      .populate("createdBy", "name email role");

    if (!project) return res.status(404).json({ message: "Project not found" });

    // Access control based on role
    if (req.user.role === "Developer") {
      // Developers can only view if they are part of the project
      if (!project.members.includes(req.user._id)) {
        return res.status(403).json({ message: "Access denied" });
      }
    } else if (req.user.role === "ProjectManager") {
      // ProjectManagers can only view projects they manage
      if (project.projectManager._id.toString() !== req.user._id.toString()) {
        return res.status(403).json({ message: "Access denied" });
      }
    }
    // Admin can view all projects

    res.json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update project
export const updateProject = async (req, res) => {
  try {
    const { name, description, deadline, status, members, projectManager } = req.body;

    const project = await Project.findById(req.params.id);

    if (!project) return res.status(404).json({ message: "Project not found" });

    // Only Admin or ProjectManager can update
    if (req.user.role === "Developer") {
      return res.status(403).json({ message: "Access denied" });
    }

    // Validate project manager if provided
    if (projectManager) {
      const manager = await User.findById(projectManager);
      if (!manager || manager.role !== "ProjectManager") {
        return res.status(400).json({ message: "Invalid project manager" });
      }
    }

    project.name = name || project.name;
    project.description = description || project.description;
    project.deadline = deadline || project.deadline;
    project.status = status || project.status;
    project.members = members || project.members;
    project.projectManager = projectManager || project.projectManager;

    await project.save();

    // Populate the project manager field before sending response
    await project.populate("projectManager", "name email role");

    res.json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//  Delete project
export const deleteProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) return res.status(404).json({ message: "Project not found" });

    if (req.user.role === "Developer") {
      return res.status(403).json({ message: "Access denied" });
    }

    await project.deleteOne();

    res.json({ message: "Project deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
