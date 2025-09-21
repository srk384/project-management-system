import axios from 'axios';
import Project from '../models/project.model.js';

export const generateUserStories = async (req, res) => {
  try {
    const { projectId, projectDescription } = req.body;

    if (!projectDescription) {
      return res.status(400).json({ message: 'projectDescription is required' });
    }

    // If projectId is provided, validate project exists and user has access
    let project = null;
    if (projectId) {
      project = await Project.findById(projectId);
      if (!project) {
        return res.status(404).json({ message: 'Project not found' });
      }

      // Check if user has access to this project
      if (req.user.role === "Developer" && !project.members.includes(req.user._id)) {
        return res.status(403).json({ message: 'Access denied to this project' });
      }
      if (req.user.role === "ProjectManager" && project.projectManager.toString() !== req.user._id.toString()) {
        return res.status(403).json({ message: 'Access denied to this project' });
      }
    }

    // Call Groq API
    const response = await axios.post(
      'https://api.groq.com/openai/v1/chat/completions',
      {
        model: 'allam-2-7b',
        messages: [
          {
            role: 'system',
            content: `You are an expert project management assistant that converts project descriptions into detailed user stories. 
            Generate user stories in the exact format: "As a [role], I want to [action], so that [benefit]."
            Focus on different user roles (customers, admins, managers, developers, etc.) and create actionable, specific user stories.
            Return only the user stories, one per line, without any additional text or numbering.`
          },
          {
            role: 'user',
            content: `Generate comprehensive user stories for this project: ${projectDescription}`
          }
        ],
        max_tokens: 1000,
        temperature: 0.7
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.GROQ_API_KEY}`
        }
      }
    );

    const aiOutput = response.data.choices[0].message.content;

    // Split into array of stories and clean them
    const userStories = aiOutput
      .split('\n')
      .map(story => story.trim())
      .filter(story => story !== '' && story.startsWith('As a'))
      .map(story => story.replace(/^\d+\.\s*/, '')); // Remove numbering if present

    // Store in project if projectId is provided
    if (project && projectId) {
      project.userStories = userStories;
      await project.save();
    }

    res.json({ 
      userStories,
      projectId: projectId || null,
      message: projectId ? 'User stories generated and saved to project' : 'User stories generated successfully'
    });
  } catch (error) {
    console.error('AI Generation Error:', error.response?.data || error.message);
    res.status(500).json({ message: 'Failed to generate user stories. Please try again.' });
  }
};
