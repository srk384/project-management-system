import API from './auth';

// Generate user stories using AI
export const generateUserStories = async (projectDescription, projectId = null) => {
  try {
    const response = await API.post('/ai/generate-user-stories', {
      projectDescription,
      projectId
    });
    return response.data;
  } catch (error) {
    console.error('Error generating user stories:', error);
    throw error;
  }
};

export default {
  generateUserStories
};