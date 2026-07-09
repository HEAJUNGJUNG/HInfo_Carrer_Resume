const API_BASE = 'http://localhost:8000/api';
const { createApp, ref, reactive, computed, onMounted } = Vue;

createApp({
  template: `
    <div id="app" :style="appStyle">
       <nav>
        <div class="nav-logo">HJ.DEV // GOVERNANCE</div>
        <div class="nav-links">
          <a href="#" @click.prevent="currentView = 'portfolio'">Portfolio</a>
          <a href="#" @click.prevent="currentView = 'admin'">Admin</a>
          <a href="/frontend/career-statement.html" style="color: #4fffb0;">📄 Statement</a>
        </div>
      </nav>

      <div v-if="loading" style="padding-top: 100px; text-align: center; color: #4fffb0; font-family: monospace;">
        <h2>로딩 중...</h2>
      </div>

      <div v-else-if="error" style="padding-top: 100px; padding: 2rem; color: #ff4444; font-family: monospace;">
        <h2>❌ 오류!</h2>
        <p>{{ error }}</p>
        <p style="font-size: 12px; margin-top: 1rem;">✓ 백엔드 서버 확인: http://localhost:8000</p>
        <p style="font-size: 12px;">✓ 프론트엔드 확인: http://localhost:3000</p>
      </div>

      <div v-else-if="currentView === 'portfolio'" class="portfolio-view">
        <!-- Hero -->
        <section id="hero">
          <div class="hero-bg-glow"></div>
          <div class="hero-inner">
            <div class="sys-status">{{ resume.personal?.status }}</div>
            <h1 class="hero-title">{{ resume.personal?.name }}<br><span>{{ resume.personal?.title }}</span></h1>
            <span class="hero-subtitle">{{ resume.personal?.subtitle }}</span>
            <p class="hero-desc">{{ resume.personal?.bio }}</p>
            <div class="tech-badges">
              <span class="badge" v-for="badge in (resume.techBadges || [])" :key="badge">{{ badge }}</span>
            </div>
          </div>
        </section>

        <!-- Career -->
        <section id="career">
          <div class="sec-inner">
            <div class="sec-header">
              <span class="sec-label">01. CAREER</span>
              <h2 class="sec-title">Work Experience</h2>
            </div>
            <div class="career-summary-card">
              <div class="cs-header">
                <div>
                  <div class="cs-corp">{{ resume.careerSummary?.company }}</div>
                  <div class="cs-role">{{ resume.careerSummary?.role }}</div>
                </div>
                <div class="cs-period">{{ resume.careerSummary?.period }}</div>
              </div>
              <div class="cs-body">
                <p>{{ resume.careerSummary?.description }}</p>
              </div>
            </div>
          </div>
        </section>

        <!-- Projects -->
        <section id="projects">
          <div class="sec-inner">
            <div class="sec-header">
              <span class="sec-label">02. CORE PROJECTS</span>
              <h2 class="sec-title">Featured Work</h2>
            </div>
            <div class="project-list">
              <div class="project-card" v-for="project in (resume.projects || [])" :key="project.id">
                <div class="pj-top">
                  <div class="pj-name">{{ project.name }}</div>
                  <div class="pj-period">{{ project.period }}</div>
                </div>
                <span class="pj-role">{{ project.role }}</span>
                <ul class="pj-bullets">
                  <li v-for="(bullet, idx) in (project.bullets || [])" :key="idx">{{ bullet }}</li>
                </ul>
                <div class="tech-badges">
                  <span class="badge" v-for="tech in (project.tech || [])" :key="tech">{{ tech }}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Skills -->
        <section id="skills">
          <div class="sec-inner">
            <div class="grid-2col">
              <div class="skill-box">
                <span class="sec-label">03. EXPERTISE</span>
                <h3>Technical Skills</h3>
                
                <div class="skill-group">
                  <div class="sg-title">Backend & Security</div>
                  <div class="sg-items">
                    <span class="sg-item" v-for="skill in (resume.skills?.backend || [])" :key="skill">{{ skill }}</span>
                  </div>
                </div>
                <div class="skill-group">
                  <div class="sg-title">DB / Infrastructure</div>
                  <div class="sg-items">
                    <span class="sg-item" v-for="skill in (resume.skills?.database || [])" :key="skill">{{ skill }}</span>
                  </div>
                </div>
                <div class="skill-group">
                  <div class="sg-title">Frontend</div>
                  <div class="sg-items">
                    <span class="sg-item" v-for="skill in (resume.skills?.frontend || [])" :key="skill">{{ skill }}</span>
                  </div>
                </div>
              </div>

              <div class="cert-box">
                <span class="sec-label">04. BACKGROUND</span>
                <h3>Education & Certifications</h3>
                <ul class="cert-list">
                  <li class="cert-item" v-for="cert in (resume.certifications || [])" :key="cert.name">
                    <span class="cert-name">{{ cert.name }}</span>
                    <span class="cert-date">{{ cert.date }}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <!-- Footer -->
        <footer>
          <div class="contact-info">
            <a :href="'mailto:' + resume.personal?.email">{{ resume.personal?.email }}</a>
            <a :href="'tel:' + resume.personal?.phone">{{ resume.personal?.phone }}</a>
          </div>
          <div class="copyright">© 2026 H.J. Jeong · Designed for Security & Governance Architecture</div>
        </footer>
      </div>

      <div v-else-if="currentView === 'admin'" class="admin-view">
        <div class="admin-container">
          <h2>👨‍💼 관리자 페이지</h2>
          
          <div class="admin-tabs">
            <button v-for="tab in adminTabs" :key="tab" @click="adminTab = tab" :class="{ active: adminTab === tab }">
              {{ tab }}
            </button>
          </div>

          <!-- Personal Info -->
          <div v-if="adminTab === 'Personal'" class="admin-section">
            <h3>📝 개인정보 수정</h3>
            <form @submit.prevent="savePersonal">
              <div class="form-group">
                <label>이름</label>
                <input v-model="formData.personal.name" type="text">
              </div>
              <div class="form-group">
                <label>직책</label>
                <input v-model="formData.personal.title" type="text">
              </div>
              <div class="form-group">
                <label>부제목</label>
                <input v-model="formData.personal.subtitle" type="text">
              </div>
              <div class="form-group">
                <label>상태 메시지</label>
                <input v-model="formData.personal.status" type="text">
              </div>
              <div class="form-group">
                <label>자기소개</label>
                <textarea v-model="formData.personal.bio" rows="5"></textarea>
              </div>
              <div class="form-group">
                <label>이메일</label>
                <input v-model="formData.personal.email" type="email">
              </div>
              <div class="form-group">
                <label>전화번호</label>
                <input v-model="formData.personal.phone" type="text">
              </div>
              <button type="submit" class="btn-save">저장</button>
            </form>
          </div>

          <!-- Career -->
          <div v-if="adminTab === 'Career'" class="admin-section">
            <h3>💼 경력 요약 수정</h3>
            <form @submit.prevent="saveCareer">
              <div class="form-group">
                <label>회사명</label>
                <input v-model="formData.careerSummary.company" type="text">
              </div>
              <div class="form-group">
                <label>직급/역할</label>
                <input v-model="formData.careerSummary.role" type="text">
              </div>
              <div class="form-group">
                <label>기간</label>
                <input v-model="formData.careerSummary.period" type="text">
              </div>
              <div class="form-group">
                <label>설명</label>
                <textarea v-model="formData.careerSummary.description" rows="5"></textarea>
              </div>
              <button type="submit" class="btn-save">저장</button>
            </form>
          </div>

          <!-- Badges -->
          <div v-if="adminTab === 'Badges'" class="admin-section">
            <h3>🏷️ 기술 뱃지</h3>
            <form @submit.prevent="saveTechBadges">
              <div class="form-group">
                <label>기술 뱃지 (줄바꿈으로 구분)</label>
                <textarea v-model="badgesText" rows="6"></textarea>
              </div>
              <button type="submit" class="btn-save">저장</button>
            </form>
          </div>

          <!-- Skills -->
          <div v-if="adminTab === 'Skills'" class="admin-section">
            <h3>💻 기술 스택 수정</h3>
            <form @submit.prevent="saveSkills">
              <div class="form-group">
                <label>Backend & Security (줄바꿈으로 구분)</label>
                <textarea v-model="skillText.backend" rows="5"></textarea>
              </div>
              <div class="form-group">
                <label>DB / Infrastructure (줄바꿈으로 구분)</label>
                <textarea v-model="skillText.database" rows="5"></textarea>
              </div>
              <div class="form-group">
                <label>Frontend (줄바꿈으로 구분)</label>
                <textarea v-model="skillText.frontend" rows="5"></textarea>
              </div>
              <button type="submit" class="btn-save">저장</button>
            </form>
          </div>

          <!-- Theme -->
          <div v-if="adminTab === 'Theme'" class="admin-section">
            <h3>🎨 테마 색상 수정</h3>
            <form @submit.prevent="saveTheme">
              <div class="form-row">
                <div class="form-group">
                  <label>배경색 (기본)</label>
                  <input v-model="formData.theme.bgBase" type="color">
                </div>
                <div class="form-group">
                  <label>배경색 (서피스)</label>
                  <input v-model="formData.theme.bgSurface" type="color">
                </div>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label>텍스트 (메인)</label>
                  <input v-model="formData.theme.textMain" type="color">
                </div>
                <div class="form-group">
                  <label>Cyan Accent</label>
                  <input v-model="formData.theme.cyanAccent" type="color">
                </div>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label>Green Accent</label>
                  <input v-model="formData.theme.greenAccent" type="color">
                </div>
                <div class="form-group">
                  <label>Blue Accent</label>
                  <input v-model="formData.theme.blueAccent" type="color">
                </div>
              </div>
              <button type="submit" class="btn-save">저장</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  `,

  setup() {
    const currentView = ref('portfolio');
    const adminTab = ref('Personal');
    const adminTabs = ['Personal', 'Career', 'Statement', 'Badges', 'Skills', 'Theme'];
    const loading = ref(true);
    const error = ref(null);
    
    const resume = reactive({
      personal: {},
      techBadges: [],
      careerSummary: {},
      projects: [],
      skills: {},
      certifications: [],
      theme: {}
    });

    const formData = reactive({
      personal: {},
      careerSummary: {},
      skills: {},
      theme: {}
    });

    const skillText = reactive({
      backend: '',
      database: '',
      frontend: ''
    });

    const badgesText = ref('');

    const appStyle = computed(() => ({
      '--bg-base': resume.theme?.bgBase || '#050508',
      '--bg-surface': resume.theme?.bgSurface || '#0a0b10',
      '--bg-card': resume.theme?.bgCard || '#12141d',
      '--text-main': resume.theme?.textMain || '#f0f2f8',
      '--text-muted': resume.theme?.textMuted || '#9aa0b8',
      '--text-faint': resume.theme?.textFaint || '#565d79',
      '--cyan-accent': resume.theme?.cyanAccent || '#00f0ff',
      '--green-accent': resume.theme?.greenAccent || '#4fffb0',
      '--blue-accent': resume.theme?.blueAccent || '#3a7afe'
    }));

    onMounted(async () => {
      try {
        const response = await fetch(`${API_BASE}/resume`);
        if (!response.ok) throw new Error('API 응답 실패');
        const data = await response.json();
        
        Object.assign(resume, data);
        Object.assign(formData, JSON.parse(JSON.stringify(data)));
        
        skillText.backend = (data.skills?.backend || []).join('\n');
        skillText.database = (data.skills?.database || []).join('\n');
        skillText.frontend = (data.skills?.frontend || []).join('\n');
        badgesText.value = (data.techBadges || []).join('\n');
        
        loading.value = false;
      } catch (err) {
        error.value = `연결 실패: ${err.message}`;
        loading.value = false;
        console.error(err);
      }
    });

    const savePersonal = async () => {
      try {
        const response = await fetch(`${API_BASE}/resume/personal`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData.personal),
        });
        if (!response.ok) throw new Error('저장 실패');
        Object.assign(resume.personal, formData.personal);
        alert('✅ 개인정보가 저장되었습니다.');
      } catch (err) {
        alert('❌ 저장 실패: ' + err.message);
      }
    };

    const saveCareer = async () => {
      try {
        const response = await fetch(`${API_BASE}/resume/career`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData.careerSummary),
        });
        if (!response.ok) throw new Error('저장 실패');
        Object.assign(resume.careerSummary, formData.careerSummary);
        alert('✅ 경력이 저장되었습니다.');
      } catch (err) {
        alert('❌ 저장 실패: ' + err.message);
      }
    };

    const saveTechBadges = async () => {
      try {
        const badges = badgesText.value.split('\n').filter(b => b.trim());
        const response = await fetch(`${API_BASE}/resume/tech-badges`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(badges),
        });
        if (!response.ok) throw new Error('저장 실패');
        resume.techBadges = badges;
        alert('✅ 기술 뱃지가 저장되었습니다.');
      } catch (err) {
        alert('❌ 저장 실패: ' + err.message);
      }
    };

    const saveSkills = async () => {
      try {
        const skills = {
          backend: skillText.backend.split('\n').filter(s => s.trim()),
          database: skillText.database.split('\n').filter(s => s.trim()),
          frontend: skillText.frontend.split('\n').filter(s => s.trim())
        };
        const response = await fetch(`${API_BASE}/resume/skills`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(skills),
        });
        if (!response.ok) throw new Error('저장 실패');
        Object.assign(resume.skills, skills);
        Object.assign(formData.skills, skills);
        alert('✅ 기술 스택이 저장되었습니다.');
      } catch (err) {
        alert('❌ 저장 실패: ' + err.message);
      }
    };

    const saveTheme = async () => {
      try {
        const response = await fetch(`${API_BASE}/resume/theme`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData.theme),
        });
        if (!response.ok) throw new Error('저장 실패');
        Object.assign(resume.theme, formData.theme);
        alert('✅ 테마가 저장되었습니다.');
      } catch (err) {
        alert('❌ 저장 실패: ' + err.message);
      }
    };

    return {
      currentView,
      adminTab,
      adminTabs,
      loading,
      error,
      resume,
      formData,
      skillText,
      badgesText,
      appStyle,
      savePersonal,
      saveCareer,
      saveTechBadges,
      saveSkills,
      saveTheme
    };
  }
}).mount('#app');
