# 🚀 React + Python Flask 풀스택 프로젝트

React 프론트엔드와 Python Flask 백엔드를 사용한 풀스택 웹 애플리케이션 템플릿입니다.

## 📋 프로젝트 구조

```
Test1/
├── frontend/              # React + Vite 프론트엔드
│   ├── src/
│   │   ├── App.jsx       # 메인 컴포넌트
│   │   ├── main.jsx      # 진입점
│   │   ├── App.css       # 스타일
│   │   └── index.css     # 글로벌 스타일
│   ├── index.html        # HTML 템플릿
│   ├── package.json      # 프론트엔드 의존성
│   └── vite.config.js    # Vite 설정
│
└── backend/              # Python Flask 백엔드
    ├── app.py            # Flask 애플리케이션
    ├── requirements.txt  # Python 의존성
    └── .env.example      # 환경 변수 예시
```

## 🛠️ 기술 스택

### 프론트엔드
- **React 18** - UI 라이브러리
- **Vite** - 빌드 도구 및 개발 서버
- **JavaScript (ES6+)** - 프로그래밍 언어

### 백엔드
- **Python 3.x** - 프로그래밍 언어
- **Flask** - 웹 프레임워크
- **Flask-CORS** - CORS 지원

## 🚀 시작하기

### 필수 요구사항

- Node.js (v18 이상)
- npm 또는 yarn
- Python (v3.8 이상)
- pip

### 1. 프로젝트 클론

```bash
git clone <repository-url>
cd Test1
```

### 2. 백엔드 설정

```bash
# backend 디렉토리로 이동
cd backend

# 가상환경 생성 (선택사항이지만 권장)
python -m venv venv

# 가상환경 활성화
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# 의존성 설치
pip install -r requirements.txt

# 백엔드 서버 실행
python app.py
```

백엔드 서버는 `http://localhost:5000`에서 실행됩니다.

### 3. 프론트엔드 설정

새 터미널을 열어서:

```bash
# frontend 디렉토리로 이동
cd frontend

# 의존성 설치
npm install

# 개발 서버 실행
npm run dev
```

프론트엔드 개발 서버는 `http://localhost:3000`에서 실행됩니다.

## 📡 API 엔드포인트

### GET `/api/hello`
초기 환영 메시지를 반환합니다.

**응답 예시:**
```json
{
  "message": "안녕하세요! React와 Python Flask가 성공적으로 연결되었습니다! 🎉"
}
```

### POST `/api/process`
텍스트를 처리하여 결과를 반환합니다.

**요청 본문:**
```json
{
  "text": "처리할 텍스트"
}
```

**응답 예시:**
```json
{
  "result": "입력하신 텍스트: \"처리할 텍스트\" | 길이: 7자 | 대문자: 처리할 텍스트"
}
```

### GET `/api/data`
샘플 사용자 데이터를 반환합니다.

### GET `/api/health`
API 헬스 체크 엔드포인트입니다.

## 🎯 주요 기능

- ✅ React 프론트엔드와 Flask 백엔드의 완전한 분리
- ✅ Vite를 통한 빠른 개발 환경
- ✅ CORS가 활성화된 RESTful API
- ✅ 프록시를 통한 API 요청 처리
- ✅ 모던한 UI/UX 디자인
- ✅ 다크/라이트 모드 지원

## 📝 개발 가이드

### 새로운 API 엔드포인트 추가

`backend/app.py`에서:

```python
@app.route('/api/your-endpoint', methods=['GET', 'POST'])
def your_function():
    # 로직 구현
    return jsonify({'data': 'your data'})
```

### 프론트엔드에서 API 호출

`frontend/src/App.jsx`에서:

```javascript
const response = await fetch('/api/your-endpoint')
const data = await response.json()
```

## 🏗️ 프로덕션 빌드

### 프론트엔드 빌드

```bash
cd frontend
npm run build
```

빌드된 파일은 `frontend/dist/` 디렉토리에 생성됩니다.

### 백엔드 배포

프로덕션 환경에서는 `app.py`의 `debug=True`를 `debug=False`로 변경하거나,
Gunicorn 같은 프로덕션 WSGI 서버를 사용하세요:

```bash
pip install gunicorn
gunicorn app:app
```

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 있습니다.

## 📞 문의

프로젝트에 대한 질문이나 제안사항이 있으시면 이슈를 생성해주세요.

---

⭐ 이 프로젝트가 도움이 되었다면 Star를 눌러주세요!
