// API 통신 유틸리티
const API_BASE = 'http://localhost:8000/api';

export const api = {
  // 이력서 전체 조회
  getResume: async () => {
    const response = await fetch(`${API_BASE}/resume`);
    return response.json();
  },

  // 개인정보 조회/수정
  getPersonal: async () => {
    const response = await fetch(`${API_BASE}/resume/personal`);
    return response.json();
  },
  updatePersonal: async (data) => {
    const response = await fetch(`${API_BASE}/resume/personal`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  // 경력 요약 조회/수정
  getCareer: async () => {
    const response = await fetch(`${API_BASE}/resume/career`);
    return response.json();
  },
  updateCareer: async (data) => {
    const response = await fetch(`${API_BASE}/resume/career`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  // 프로젝트 조회/수정/추가/삭제
  getProjects: async () => {
    const response = await fetch(`${API_BASE}/resume/projects`);
    return response.json();
  },
  getProject: async (id) => {
    const response = await fetch(`${API_BASE}/resume/projects/${id}`);
    return response.json();
  },
  createProject: async (data) => {
    const response = await fetch(`${API_BASE}/resume/projects`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json();
  },
  updateProject: async (id, data) => {
    const response = await fetch(`${API_BASE}/resume/projects/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json();
  },
  deleteProject: async (id) => {
    const response = await fetch(`${API_BASE}/resume/projects/${id}`, {
      method: 'DELETE',
    });
    return response.json();
  },

  // 기술 스택 조회/수정
  getSkills: async () => {
    const response = await fetch(`${API_BASE}/resume/skills`);
    return response.json();
  },
  updateSkills: async (data) => {
    const response = await fetch(`${API_BASE}/resume/skills`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  // 자격증 조회/수정
  getCertifications: async () => {
    const response = await fetch(`${API_BASE}/resume/certifications`);
    return response.json();
  },
  updateCertifications: async (data) => {
    const response = await fetch(`${API_BASE}/resume/certifications`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  // 테마 조회/수정
  getTheme: async () => {
    const response = await fetch(`${API_BASE}/resume/theme`);
    return response.json();
  },
  updateTheme: async (data) => {
    const response = await fetch(`${API_BASE}/resume/theme`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  // 기술 뱃지 조회/수정
  getTechBadges: async () => {
    const response = await fetch(`${API_BASE}/resume/tech-badges`);
    return response.json();
  },
  updateTechBadges: async (data) => {
    const response = await fetch(`${API_BASE}/resume/tech-badges`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json();
  },
};
