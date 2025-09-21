import Task from "../models/task.model.js";
import Project from "../models/project.model.js";

// Create task
export const createTask = async (req, res) => {
  try {
    const { name, description, deadline, assignedTo, project } = req.body;

    // Ensure project exists
    const projectExists = await Project.findById(project);
    if (!projectExists) return res.status(404).json({ message: "Project not found" });

    const task = await Task.create({
      name,
      description,
      deadline,
      assignedTo,
      project,
      createdBy: req.user._id,
    });

    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get tasks (filter by project or assignedTo)
export const getTasks = async (req, res) => {
  try {
    let query = {};

    if (req.user.role === "Developer") {
      // Developers only see tasks assigned to them
      query.assignedTo = req.user._id;
    } else if (req.user.role === "ProjectManager") {
      // ProjectManagers see tasks from projects they manage
      const userProjects = await Project.find({ projectManager: req.user._id }).select('_id');
      const projectIds = userProjects.map(p => p._id);
      
      if (req.query.project) {
        // If requesting specific project, check if ProjectManager has access to it
        if (projectIds.some(id => id.toString() === req.query.project)) {
          query.project = req.query.project;
        } else {
          return res.status(403).json({ message: "Access denied to this project" });
        }
      } else {
        // If no specific project requested, show all tasks from managed projects
        query.project = { $in: projectIds };
      }
    } else if (req.query.project) {
      // Admin can filter by specific project
      query.project = req.query.project;
    }
    // Admin without project filter sees all tasks

    const tasks = await Task.find(query)
      .populate("assignedTo", "name email role")
      .populate("project", "name projectManager")
      .populate("createdBy", "name email role");

    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update task
export const updateTask = async (req, res) => {
  try {
    const { name, description, status, deadline, assignedTo } = req.body;
    const task = await Task.findById(req.params.id);

    if (!task) return res.status(404).json({ message: "Task not found" });

    // Developers can only update status of assigned tasks
    if (req.user.role === "Developer") {
      if (task.assignedTo?._id.toString() !== req.user._id.toString()) {
        return res.status(403).json({ message: "Access denied" });
      }
      task.status = status || task.status;
    } else {
      // Admin & Manager can update everything
      task.name = name || task.name;
      task.description = description || task.description;
      task.status = status || task.status;
      task.deadline = deadline || task.deadline;
      task.assignedTo = assignedTo || task.assignedTo;
    }

    await task.save();
    res.json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete task
export const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });

    if (req.user.role === "Developer") {
      return res.status(403).json({ message: "Access denied" });
    }

    await task.deleteOne();
    res.json({ message: "Task deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
