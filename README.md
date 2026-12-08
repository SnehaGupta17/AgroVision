# AgroVision

AgroVision is an AI-assisted agricultural decision-support platform developed as a final-year team project. It helps farmers make informed decisions using real-time weather data, market information, soil and farm details, sustainability analysis, and AI-generated crop recommendations.

The project is divided into a React/Vite frontend and a FastAPI backend powered by CrewAI and Google Gemini.

## Features

- Farmer registration and login
- Personalized farmer dashboard
- Location-based weather analysis
- AI-generated weather insights
- Top crop recommendations with confidence scores and risks
- Market price and crop profitability analysis
- Soil and sustainability analysis
- Recommendation history
- Farm profile management
- Government scheme and eligibility information
- Farm analytics and notification settings
- Multilingual interface support
- Responsive frontend with cached API requests

## Tech Stack

### Frontend

- React 19
- Vite
- React Router
- Axios
- TanStack React Query
- Tailwind CSS
- Recharts
- Framer Motion
- Lucide React

### Backend

- Python
- FastAPI
- SQLAlchemy
- PostgreSQL
- CrewAI
- Google Gemini API
- Open-Meteo Weather API
- Data.gov market data API

## AI Agents

AgroVision uses specialized AI agents for analysis:

| Agent | Responsibility |
|---|---|
| Weather Agent | Converts live weather conditions into agricultural insights |
| Market Agent | Analyses crop demand and market price information |
| Sustainability Agent | Evaluates farm and environmental sustainability factors |
| Soil Agent | Supports soil-card and soil-related analysis |
| Recommendation Agent | Combines all analyses and recommends suitable crops |

The weather, market, sustainability, and recommendation agents are orchestrated using CrewAI. Gemini API key rotation and local response caching help manage API quota limits.

## Project Structure

```text
agrovision-main/
├── frontend/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       ├── contexts/
│       ├── data/
│       ├── hooks/
│       ├── pages/
│       ├── services/
│       └── utils/
├── backend/
│   ├── app/
│   │   ├── agents/
│   │   ├── api/
│   │   ├── crews/
│   │   ├── database/
│   │   ├── models/
│   │   ├── schemas/
│   │   └── services/
│   └── requirements.txt
└── sample soil card/
```

## Prerequisites

Install the following before running the project:

- Python 3.10 or newer
- Node.js LTS
- npm
- PostgreSQL
- A Google Gemini API key
- A Data.gov API key for live market data

## Environment Variables

Create `backend/.env` and add the required values:

```env
DATABASE_URL=postgresql://username:password@localhost:5432/agrovision

GEMINI_API_KEY=your_gemini_api_key
# Optional: the application supports rotating between multiple Gemini keys
GEMINI_API_KEY1=your_first_gemini_api_key
GEMINI_API_KEY2=your_second_gemini_api_key
GEMINI_API_KEY3=your_third_gemini_api_key

LLM_MODEL=gemini-2.5-flash
DATA_GOV_API_KEY=your_data_gov_api_key
```

Keep API keys and database credentials private. The `.env` file is excluded by `.gitignore`.

## Database Setup

Create an empty PostgreSQL database named `agrovision`, or use the database name in your `DATABASE_URL`.

```sql
CREATE DATABASE agrovision;
```

SQLAlchemy creates the application tables during backend startup. The backend also includes startup checks that add newly required columns to existing user tables.

## Backend Setup

Open a terminal in the project root:

```powershell
cd backend

python -m venv venv
.\venv\Scripts\Activate.ps1

python -m pip install --upgrade pip
pip install -r requirements.txt

uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

The backend will run at:

- API: http://127.0.0.1:8000
- Interactive Swagger documentation: http://127.0.0.1:8000/docs
- Alternative API documentation: http://127.0.0.1:8000/redoc

## Frontend Setup

Open a second terminal in the project root:

```powershell
cd frontend
npm install
npm run dev
```

Open the local URL shown by Vite, normally:

- http://localhost:5173

The frontend sends API requests to `http://localhost:8000`.

## Running the Application

1. Start PostgreSQL.
2. Configure `backend/.env`.
3. Start the FastAPI backend.
4. Start the Vite frontend.
5. Open the frontend URL in a browser.

## Available Commands

### Frontend

```powershell
npm run dev       # Start the development server
npm run build     # Create a production build
npm run preview   # Preview the production build
npm run lint      # Run ESLint
```

### Backend Test Scripts

```powershell
python test_env.py
python test_geocoding.py
python test_market_api.py
python test_crew_runner.py
```

Run these scripts from the `backend` directory after configuring `.env`.

## Main API Routes

| Route group | Purpose |
|---|---|
| `/users` | Authentication and user account operations |
| `/farms` | Farm-related information |
| `/weather` | Live weather and AI weather analysis |
| `/market` | Market prices and market analysis |
| `/recommendation` | Crop recommendation generation |
| `/history` | Stored recommendation history |
| `/sustainability` | Sustainability analysis |
| `/soil` | Soil and soil-card analysis |
| `/profile` | Farmer profile operations |
| `/notifications` | Notifications |
| `/settings` | User settings |

Full request and response schemas are available in the Swagger UI.

## Team and Contributions

AgroVision was developed by a team as a final-year project. My primary contributions included:

- Team leadership and task coordination
- Project planning and technical documentation
- Weather agent design and implementation
- Frontend development in collaboration with the team
- UI and prototype design
- Integration of frontend features with backend APIs

## Future Improvements

- Deploy the frontend and backend to cloud hosting
- Add a dedicated mobile application
- Expand market data coverage
- Improve recommendation explainability
- Add automated test coverage
- Add real-time notifications
- Strengthen authentication and authorization
  

## Copyright
This software source code is registered with the Copyright Office, Government of India (**Reg. No. SW-2026024872**).
