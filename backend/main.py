from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List
import json
import os
from pathlib import Path

app = FastAPI()

# CORS 설정 (Vue 앱에서 접근 가능하도록)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 데이터 파일 경로
DATA_FILE = Path(__file__).parent / "data" / "resume.json"

# Pydantic 모델
class PersonalInfo(BaseModel):
    name: str
    title: str
    subtitle: str
    status: str
    bio: str
    email: str
    phone: str

class CareerSummary(BaseModel):
    company: str
    role: str
    period: str
    description: str

class Project(BaseModel):
    id: str
    name: str
    period: str
    role: str
    bullets: List[str]
    tech: List[str]

class Skills(BaseModel):
    backend: List[str]
    database: List[str]
    frontend: List[str]

class Certification(BaseModel):
    name: str
    date: str

class Theme(BaseModel):
    bgBase: str
    bgSurface: str
    bgCard: str
    textMain: str
    textMuted: str
    textFaint: str
    cyanAccent: str
    greenAccent: str
    blueAccent: str

class Resume(BaseModel):
    personal: PersonalInfo
    techBadges: List[str]
    careerSummary: CareerSummary
    projects: List[Project]
    skills: Skills
    certifications: List[Certification]
    theme: Theme

# 유틸리티 함수
def load_resume():
    """JSON 파일에서 이력서 데이터 로드"""
    with open(DATA_FILE, 'r', encoding='utf-8') as f:
        return json.load(f)

def save_resume(data):
    """이력서 데이터를 JSON 파일에 저장"""
    with open(DATA_FILE, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

# API 라우트
@app.get("/api/resume")
async def get_resume():
    """전체 이력서 데이터 조회"""
    try:
        data = load_resume()
        return data
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/resume/personal")
async def get_personal():
    """개인정보 조회"""
    data = load_resume()
    return data.get("personal")

@app.put("/api/resume/personal")
async def update_personal(personal: PersonalInfo):
    """개인정보 수정"""
    data = load_resume()
    data["personal"] = personal.dict()
    save_resume(data)
    return {"status": "success", "message": "개인정보가 업데이트되었습니다."}

@app.get("/api/resume/career-statement")
async def get_career_statement():
    """경력기술서 조회"""
    data = load_resume()
    return data.get("careerStatement")

@app.put("/api/resume/career-statement")
async def update_career_statement(statement: dict):
    """경력기술서 수정"""
    data = load_resume()
    data["careerStatement"] = statement
    save_resume(data)
    return {"status": "success", "message": "경력기술서가 업데이트되었습니다."}

@app.put("/api/resume/career")
async def update_career(career: CareerSummary):
    """경력 요약 수정"""
    data = load_resume()
    data["careerSummary"] = career.dict()
    save_resume(data)
    return {"status": "success", "message": "경력이 업데이트되었습니다."}

@app.get("/api/resume/projects")
async def get_projects():
    """프로젝트 목록 조회"""
    data = load_resume()
    return data.get("projects", [])

@app.get("/api/resume/projects/{project_id}")
async def get_project(project_id: str):
    """특정 프로젝트 조회"""
    data = load_resume()
    projects = data.get("projects", [])
    project = next((p for p in projects if p["id"] == project_id), None)
    if not project:
        raise HTTPException(status_code=404, detail="프로젝트를 찾을 수 없습니다.")
    return project

@app.post("/api/resume/projects")
async def create_project(project: Project):
    """새로운 프로젝트 추가"""
    data = load_resume()
    data["projects"].append(project.dict())
    save_resume(data)
    return {"status": "success", "message": "프로젝트가 추가되었습니다.", "project": project}

@app.put("/api/resume/projects/{project_id}")
async def update_project(project_id: str, project: Project):
    """프로젝트 수정"""
    data = load_resume()
    projects = data.get("projects", [])
    idx = next((i for i, p in enumerate(projects) if p["id"] == project_id), None)
    if idx is None:
        raise HTTPException(status_code=404, detail="프로젝트를 찾을 수 없습니다.")
    data["projects"][idx] = project.dict()
    save_resume(data)
    return {"status": "success", "message": "프로젝트가 업데이트되었습니다."}

@app.delete("/api/resume/projects/{project_id}")
async def delete_project(project_id: str):
    """프로젝트 삭제"""
    data = load_resume()
    data["projects"] = [p for p in data.get("projects", []) if p["id"] != project_id]
    save_resume(data)
    return {"status": "success", "message": "프로젝트가 삭제되었습니다."}

@app.get("/api/resume/skills")
async def get_skills():
    """기술 스택 조회"""
    data = load_resume()
    return data.get("skills")

@app.put("/api/resume/skills")
async def update_skills(skills: Skills):
    """기술 스택 수정"""
    data = load_resume()
    data["skills"] = skills.dict()
    save_resume(data)
    return {"status": "success", "message": "기술 스택이 업데이트되었습니다."}

@app.get("/api/resume/certifications")
async def get_certifications():
    """자격증 조회"""
    data = load_resume()
    return data.get("certifications", [])

@app.put("/api/resume/certifications")
async def update_certifications(certifications: List[Certification]):
    """자격증 수정"""
    data = load_resume()
    data["certifications"] = [c.dict() for c in certifications]
    save_resume(data)
    return {"status": "success", "message": "자격증이 업데이트되었습니다."}

@app.get("/api/resume/theme")
async def get_theme():
    """테마 설정 조회"""
    data = load_resume()
    return data.get("theme")

@app.put("/api/resume/theme")
async def update_theme(theme: Theme):
    """테마 설정 수정"""
    data = load_resume()
    data["theme"] = theme.dict()
    save_resume(data)
    return {"status": "success", "message": "테마가 업데이트되었습니다."}

@app.get("/api/resume/tech-badges")
async def get_tech_badges():
    """기술 뱃지 조회"""
    data = load_resume()
    return data.get("techBadges", [])

@app.put("/api/resume/tech-badges")
async def update_tech_badges(badges: List[str]):
    """기술 뱃지 수정"""
    data = load_resume()
    data["techBadges"] = badges
    save_resume(data)
    return {"status": "success", "message": "기술 뱃지가 업데이트되었습니다."}

@app.get("/health")
async def health_check():
    """헬스 체크"""
    return {"status": "ok"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
