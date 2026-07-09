# Portfolio CMS 시스템

코드 수정 없이 웹사이트에서 직접 이력서 및 포트폴리오 내용을 관리할 수 있는 CMS 시스템입니다.

## 🛠 기술 스택

- **백엔드**: FastAPI (Python)
- **프론트엔드**: Vue.js 3
- **데이터 저장**: JSON 파일 기반
- **API 통신**: REST API

## 📦 설치 방법

### 1. 백엔드 설정 (FastAPI)

#### 필수 설치
```bash
# Python 3.8+ 필요
python --version

# 의존성 설치
cd backend
pip install -r requirements.txt
```

#### 백엔드 실행
```bash
cd backend
python main.py
```

서버는 `http://localhost:8000`에서 실행됩니다.

**API 문서**: `http://localhost:8000/docs` (Swagger UI)

### 2. 프론트엔드 설정

프론트엔드는 정적 파일이므로 간단한 HTTP 서버가 필요합니다.

#### 옵션 A: Python 내장 서버 사용
```bash
cd frontend
python -m http.server 3000
```

#### 옵션 B: Node.js HTTP 서버
```bash
npm install -g http-server
cd frontend
http-server -p 3000
```

#### 옵션 C: VS Code Live Server 확장
- VS Code에서 Live Server 확장 설치
- `frontend/index.html` 우클릭 → "Open with Live Server"

프론트엔드는 `http://localhost:3000` (또는 Live Server의 할당된 포트)에서 접근 가능합니다.

## 🚀 사용 방법

### 포트폴리오 보기
1. 브라우저에서 `http://localhost:3000` 접속
2. "Portfolio" 탭에서 이력서 내용 확인

### 관리자 페이지 (수정)
1. 브라우저에서 `http://localhost:3000` 접속
2. 상단 "Admin" 링크 클릭
3. 각 탭에서 원하는 내용 수정:
   - **Personal**: 이름, 직책, 자기소개, 연락처
   - **Career**: 현재 경력 요약
   - **Projects**: 프로젝트 추가/수정/삭제
   - **Skills**: 기술 스택
   - **Theme**: 색상 테마 변경

## 📝 데이터 구조

### resume.json 파일 구조
```json
{
  "personal": {
    "name": "정혜정",
    "title": "Backend Security Architect",
    ...
  },
  "careerSummary": { ... },
  "projects": [ ... ],
  "skills": { ... },
  "certifications": [ ... ],
  "theme": { ... }
}
```

모든 데이터는 `backend/data/resume.json`에 JSON 형식으로 저장됩니다.

## 🔌 API 엔드포인트

### 조회 API
- `GET /api/resume` - 전체 이력서 조회
- `GET /api/resume/personal` - 개인정보 조회
- `GET /api/resume/career` - 경력 요약 조회
- `GET /api/resume/projects` - 프로젝트 목록 조회
- `GET /api/resume/projects/{id}` - 특정 프로젝트 조회
- `GET /api/resume/skills` - 기술 스택 조회
- `GET /api/resume/certifications` - 자격증 조회
- `GET /api/resume/theme` - 테마 설정 조회
- `GET /api/resume/tech-badges` - 기술 뱃지 조회

### 수정 API
- `PUT /api/resume/personal` - 개인정보 수정
- `PUT /api/resume/career` - 경력 요약 수정
- `POST /api/resume/projects` - 프로젝트 추가
- `PUT /api/resume/projects/{id}` - 프로젝트 수정
- `DELETE /api/resume/projects/{id}` - 프로젝트 삭제
- `PUT /api/resume/skills` - 기술 스택 수정
- `PUT /api/resume/certifications` - 자격증 수정
- `PUT /api/resume/theme` - 테마 설정 수정
- `PUT /api/resume/tech-badges` - 기술 뱃지 수정

## 🎨 색상 커스터마이징

Admin > Theme 탭에서 실시간으로 색상을 변경할 수 있습니다.
- Background colors (bgBase, bgSurface, bgCard)
- Text colors (textMain, textMuted, textFaint)
- Accent colors (cyanAccent, greenAccent, blueAccent)

변경사항은 즉시 저장되고 포트폴리오에 반영됩니다.

## 🚨 주의사항

1. **동시 편집 불가**: 현재는 단일 사용자를 위한 시스템입니다.
2. **백업**: 중요한 데이터는 정기적으로 `resume.json` 파일을 백업하세요.
3. **CORS**: 현재 모든 origin에서 접근 가능하도록 설정되어 있습니다. (개발 환경용)

## 📂 프로젝트 구조

```
portfolio/
├── backend/
│   ├── main.py                 # FastAPI 애플리케이션
│   ├── requirements.txt         # Python 의존성
│   └── data/
│       └── resume.json         # 이력서 데이터
├── frontend/
│   ├── index.html              # 메인 HTML
│   ├── js/
│   │   ├── app.js              # Vue 메인 앱
│   │   └── api.js              # API 호출 함수
│   └── css/
│       └── styles.css          # 스타일시트
└── README.md                    # 이 파일
```

## 🔧 트러블슈팅

### CORS 에러 발생
- 백엔드에서 CORS 설정이 활성화되어 있는지 확인
- 프론트엔드 `api.js`의 `API_BASE` URL이 올바른지 확인

### 포트 충돌
- 포트 8000 (백엔드) 또는 3000 (프론트엔드)이 이미 사용 중인 경우:
  - 다른 포트로 변경하고 대응하는 설정 파일 수정

### 데이터 저장 실패
- `backend/data/` 디렉토리 권한 확인
- JSON 파일 형식이 올바른지 확인

## 📞 연락처

- 이메일: heajung97@naver.com
- 전화: 010-3887-2754

---

**마지막 업데이트**: 2026년 7월
