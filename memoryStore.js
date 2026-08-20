const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const DATA_FILE = path.join(__dirname, '..', 'data_store.json');

// Default initial seed data for demo mode
const getDefaultData = () => {
  const salt = bcrypt.genSaltSync(10);
  const demoPasswordHash = bcrypt.hashSync('demo1234', salt);

  const defaultUser = {
    _id: 'usr_demo_1',
    name: 'Alex Rivera',
    email: 'alex@devpulse.io',
    password: demoPasswordHash,
    role: 'Lead Developer',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    createdAt: new Date().toISOString()
  };

  const defaultProjects = [
    {
      _id: 'proj_1',
      title: 'DevPulse Core SaaS',
      key: 'DP',
      description: 'AI-Powered project and task management dashboard platform built with React and Express.',
      techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'AI'],
      members: ['Alex Rivera', 'Sarah Chen', 'Marcus Vance'],
      status: 'active',
      createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      _id: 'proj_2',
      title: 'Cloud Infra Migration',
      key: 'CIM',
      description: 'Migrating microservices from legacy VM clusters to auto-scaling Kubernetes engine.',
      techStack: ['Kubernetes', 'Docker', 'AWS', 'Terraform'],
      members: ['Sarah Chen', 'David Kim'],
      status: 'active',
      createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      _id: 'proj_3',
      title: 'Mobile App V2',
      key: 'MA',
      description: 'Next-generation mobile experience with offline sync and push alerts.',
      techStack: ['React Native', 'TypeScript', 'GraphQL'],
      members: ['Marcus Vance', 'Alex Rivera'],
      status: 'planning',
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
    }
  ];

  const defaultTasks = [
    {
      _id: 'task_1',
      projectId: 'proj_1',
      title: 'Implement JWT Auth & Middleware',
      description: 'Set up secure bearer token auth with bcrypt hashing and user sessions.',
      status: 'Done',
      priority: 'High',
      estimatedHours: 6,
      loggedHours: 6,
      dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      assignee: 'Alex Rivera',
      tags: ['Security', 'Backend'],
      subtasks: [
        { id: 'sub_1', title: 'Write authController login/register', completed: true },
        { id: 'sub_2', title: 'Add JWT verify middleware', completed: true },
        { id: 'sub_3', title: 'Store token in localStorage context', completed: true }
      ],
      createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      _id: 'task_2',
      projectId: 'proj_1',
      title: 'Build Interactive Kanban Board',
      description: 'Create responsive drag-and-drop or column select interface with priority badges.',
      status: 'In Progress',
      priority: 'Urgent',
      estimatedHours: 12,
      loggedHours: 8,
      dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      assignee: 'Alex Rivera',
      tags: ['Frontend', 'UI/UX'],
      subtasks: [
        { id: 'sub_4', title: 'Implement status columns & card components', completed: true },
        { id: 'sub_5', title: 'Add filter by tag, priority, and text search', completed: true },
        { id: 'sub_6', title: 'Integrate status state mutations', completed: false }
      ],
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      _id: 'task_3',
      projectId: 'proj_1',
      title: 'Integrate Smart AI Task Decomposer',
      description: 'Use AI algorithm to automatically split complex feature specifications into subtasks.',
      status: 'To Do',
      priority: 'High',
      estimatedHours: 8,
      loggedHours: 0,
      dueDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      assignee: 'Sarah Chen',
      tags: ['AI', 'Feature'],
      subtasks: [
        { id: 'sub_7', title: 'Create /api/ai/suggest-subtasks route', completed: false },
        { id: 'sub_8', title: 'Build AI prompt parser engine', completed: false }
      ],
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      _id: 'task_4',
      projectId: 'proj_1',
      title: 'Setup Visual Analytics Dashboard',
      description: 'Render real-time completion velocity, status distribution charts, and workload metrics.',
      status: 'In Progress',
      priority: 'Medium',
      estimatedHours: 7,
      loggedHours: 3,
      dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      assignee: 'Marcus Vance',
      tags: ['Analytics', 'Charts'],
      subtasks: [
        { id: 'sub_9', title: 'Calculate task completion velocity', completed: true },
        { id: 'sub_10', title: 'Render priority breakdown pie chart', completed: false }
      ],
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      _id: 'task_5',
      projectId: 'proj_2',
      title: 'Dockerize Backend Services',
      description: 'Write multi-stage Dockerfiles and compose configuration for Express app.',
      status: 'Review',
      priority: 'High',
      estimatedHours: 5,
      loggedHours: 4,
      dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      assignee: 'Sarah Chen',
      tags: ['DevOps', 'Docker'],
      subtasks: [
        { id: 'sub_11', title: 'Optimize node alpine base image', completed: true },
        { id: 'sub_12', title: 'Add health check probe', completed: true }
      ],
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      _id: 'task_6',
      projectId: 'proj_1',
      title: 'Add Light / Dark Glassmorphic Theme Switcher',
      description: 'Implement CSS design tokens and smooth transitions across all cards and modal dialogs.',
      status: 'Done',
      priority: 'Low',
      estimatedHours: 3,
      loggedHours: 3,
      dueDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      assignee: 'Alex Rivera',
      tags: ['Frontend', 'Theme'],
      subtasks: [
        { id: 'sub_13', title: 'Define theme context state', completed: true },
        { id: 'sub_14', title: 'Add toggle icon in Navbar', completed: true }
      ],
      createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString()
    }
  ];

  return { users: [defaultUser], projects: defaultProjects, tasks: defaultTasks };
};

let memoryDb = null;

const loadData = () => {
  if (memoryDb) return memoryDb;
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf-8');
      memoryDb = JSON.parse(raw);
    } else {
      memoryDb = getDefaultData();
      saveData();
    }
  } catch (e) {
    console.error('Failed reading data file, initializing defaults:', e.message);
    memoryDb = getDefaultData();
  }
  return memoryDb;
};

const saveData = () => {
  if (!memoryDb) return;
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(memoryDb, null, 2), 'utf-8');
  } catch (e) {
    console.error('Failed saving data store:', e.message);
  }
};

module.exports = {
  getData: loadData,
  saveData
};
