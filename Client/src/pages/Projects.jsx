import { useEffect, useState } from "react";
import {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
} from "../api/project";
import { getUsers } from "../api/auth"; // fetch all users
import { useNavigate } from "react-router-dom";
import Modal from "../components/Modal";
import AIUserStoryGenerator from "../components/AIUserStoryGenerator";
import { Link } from "react-router-dom";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [projectManager, setProjectManager] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [aiGeneratorOpen, setAiGeneratorOpen] = useState(false);
  const [selectedProjectForAI, setSelectedProjectForAI] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProjects();
    fetchUsers();
    // Get current user
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await getProjects();
      setProjects(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await getUsers();
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    }
  };


  const openModal = (project = null) => {
    if (project) {
      setEditingId(project._id);
      setName(project.name);
      setDescription(project.description);
      setProjectManager(project.projectManager?._id || "");
    } else {
      setEditingId(null);
      setName("");
      setDescription("");
      setProjectManager("");
    }
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    // For admins creating new projects, project manager is required
    if (!editingId && user?.role === "Admin" && !projectManager) {
      alert("Please select a project manager for the project.");
      return;
    }

    try {
      if (editingId) {
        await updateProject(editingId, { name, description, projectManager });
      } else {
        await createProject({ name, description, projectManager });
      }
      setModalOpen(false);
      setName("");
      setDescription("");
      setProjectManager("");
      setEditingId(null);
      fetchProjects();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this project?"))
      return;
    try {
      await deleteProject(id);
      fetchProjects();
    } catch (err) {
      console.error(err);
    }
  };

  const handleOpenAI = (project) => {
    setSelectedProjectForAI(project);
    setAiGeneratorOpen(true);
  };

  const handleAIStoriesGenerated = (stories) => {
    // Refresh projects to show updated user stories
    fetchProjects();
    setAiGeneratorOpen(false);
    setSelectedProjectForAI(null);
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Projects</h1>
            <p className="text-gray-600 mt-2">Manage all your projects</p>
          </div>
          <button
            onClick={() => openModal()}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-md hover:shadow-lg"
          >
            + New Project
          </button>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.length === 0 ? (
          <div className="col-span-full text-center py-12">
            <p className="text-gray-500 text-lg">No projects yet. Create one above!</p>
          </div>
        ) : (
          projects.map((p) => (
            <div
              key={p._id}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 group"
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center space-x-3">
                    <h3 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {p.name}
                    </h3>
                    {p.userStories && p.userStories.length > 0 && (
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        {p.userStories.length} Stories
                      </span>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenAI(p);
                      }}
                      className="bg-purple-100 text-purple-600 p-2 rounded-lg hover:bg-purple-200 transition-colors"
                      title="Generate User Stories with AI"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                      </svg>
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        openModal(p);
                      }}
                      className="bg-blue-100 text-blue-600 p-2 rounded-lg hover:bg-blue-200 transition-colors"
                      title="Edit Project"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(p._id);
                      }}
                      className="bg-red-100 text-red-600 p-2 rounded-lg hover:bg-red-200 transition-colors"
                      title="Delete Project"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
                <p className="text-gray-600 mb-4 line-clamp-3">{p.description}</p>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-500">Project Manager</span>
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-6 w-6">
                        <div className="h-6 w-6 rounded-full bg-blue-500 flex items-center justify-center">
                          <span className="text-xs font-medium text-white">
                            {p.projectManager?.name ? 
                              p.projectManager.name.split(" ").map(word => word.charAt(0)).join("").toUpperCase().slice(0, 2) :
                              "PM"
                            }
                          </span>
                        </div>
                      </div>
                      <div className="ml-2">
                        <span className="text-sm text-gray-900">{p.projectManager?.name || 'Unassigned'}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${
                      p.status === "Completed" 
                        ? "bg-green-100 text-green-800" 
                        : p.status === "In Progress"
                        ? "bg-blue-100 text-blue-800"
                        : "bg-gray-100 text-gray-800"
                    }`}>
                      {p.status || "Not Started"}
                    </span>
                    <span className="text-sm text-gray-500">
                      {new Date(p.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex space-x-2">
                    <Link
                      to={`/projects/${p._id}/stories`}
                      className="flex-1 bg-green-100 text-green-700 px-3 py-2 rounded-lg hover:bg-green-200 transition-colors text-center text-sm font-medium flex items-center justify-center space-x-2"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <span>User Stories</span>
                    </Link>
                    <Link
                      to={`/project/${p._id}/tasks`}
                      className="flex-1 bg-blue-100 text-blue-700 px-3 py-2 rounded-lg hover:bg-blue-200 transition-colors text-center text-sm font-medium flex items-center justify-center space-x-2"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                      </svg>
                      <span>Tasks</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal for Create/Edit */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? "Edit Project" : "Create Project"}
      >
        <form onSubmit={handleSave} className="flex flex-col gap-3">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Project Name"
            className="border p-2 rounded"
            required
          />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description"
            className="border p-2 rounded"
            required
          />
          
          {/* Project Manager Dropdown - Only show for Admin */}
          {user?.role === "Admin" && (
            <select
              value={projectManager}
              onChange={(e) => setProjectManager(e.target.value)}
              className="border p-2 rounded"
              required
            >
              <option value="">Select Project Manager</option>
              {users?.filter(u => u.role === "ProjectManager")?.map((u) => (
                <option key={u._id} value={u._id}>
                  {u.name} ({u.email})
                </option>
                )) || []}
              </select>
          )}
          
          <button
            type="submit"
            className={`${
              editingId
                ? "bg-green-600 hover:bg-green-700"
                : "bg-blue-600 hover:bg-blue-700"
            } text-white px-4 py-2 rounded`}
          >
            {editingId ? "Update" : "Create"}
          </button>
        </form>
      </Modal>

      {/* AI User Story Generator Modal */}
      <AIUserStoryGenerator
        isOpen={aiGeneratorOpen}
        onClose={() => {
          setAiGeneratorOpen(false);
          setSelectedProjectForAI(null);
        }}
        projectId={selectedProjectForAI?._id}
        onStoriesGenerated={handleAIStoriesGenerated}
      />
    </div>
  );
}

export default Projects;
