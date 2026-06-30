# AgroVision

AgroVision is split into a FastAPI backend and a React/Vite frontend.

## Clone The Project

```bash
git clone [https://github.com/komalg11/agrovision].git
cd agrovision
```

## Backend Setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

## Frontend Setup

Open a second terminal and run:

```bash
cd frontend
npm install
npm run dev
```

## Notes

- The backend expects its environment variables in `backend/.env`.
- The frontend talks to the backend at `http://127.0.0.1:8000` by default.
- Run the backend and frontend in separate terminals so both stay active.
