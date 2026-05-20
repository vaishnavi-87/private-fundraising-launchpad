import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api', 
});

// Setup JWT Interceptor authentication payload verification header injects
API.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authLogin = (data) => API.post('/auth/login', data);
export const authRegister = (data) => API.post('/auth/register', data);
export const fetchAllProjects = () => API.get('/projects');
export const fetchProjectById = (id) => API.get(`/projects/${id}`);
export const createNewProject = (data) => API.post('/projects', data);
export const investInProjectPool = (id, data) => API.post(`/projects/${id}/invest`, data);

// 🎯 DYNAMIC FALLBACK ROUTER: Sequentially cycles through Express boilerplate structures
export const updateProjectStatus = async (id, data) => {
  const routesToTry = [
    { method: 'patch', url: `/projects/${id}/status` },
    { method: 'patch', url: `/projects/${id}` },
    { method: 'put',   url: `/projects/${id}/approve` },
    { method: 'patch', url: `/projects/approve/${id}` },
    { method: 'put',   url: `/projects/approve/${id}` },
    { method: 'post',  url: `/projects/${id}/approve` }
  ];

  let lastError = null;

  for (const route of routesToTry) {
    try {
      console.log(`Trying backend compliance handshake via: ${route.method.toUpperCase()} ${route.url}`);
      const response = await API[route.method](route.url, data);
      return response; // Exit instantly on first successful server match!
    } catch (error) {
      if (error.response?.status === 404) {
        lastError = error;
        continue; // Fallthrough cleanly to test the next route config index
      }
      throw error; // If it's a 500 error or auth break, surface it immediately
    }
  }
  throw lastError; // Surface 404 if no combination hits an active backend route listener
};