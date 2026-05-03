<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=auto&height=200&section=header&text=Aura%20Luxury%20Footwear&fontSize=50&animation=fadeIn" width="100%" />

  [![Typing SVG](https://readme-typing-svg.herokuapp.com?font=Fira+Code&weight=500&size=24&pause=1000&color=D4AF37&center=true&vCenter=true&width=600&height=50&lines=Premium+Minimalist+E-Commerce;React+%2B+FastAPI+Architecture;Cloud+Run+Deployed)](https://git.io/typing-svg)

  **Aura** is a premium, minimalist e-commerce platform designed for luxury footwear.
  
  [**View Live Deployment**](https://aura-footwear-faqin3klqq-uc.a.run.app)
</div>

---

## ✨ Features
- **Sophisticated UI/UX:** Built with React, Tailwind CSS, and Framer Motion for a fluid, high-end feel.
- **Aura Concierge:** A specialized chatbot implementing keyword-based logic to assist high-value clients.
- **Slide-out Cart:** Persistent, elegant shopping cart experience.
- **Unified Deployment:** Single-container architecture serving both the React SPA and the FastAPI backend.
- **Cloud Run Native:** Deployed to Google Cloud Run, configured to stay warm with min-instances for zero cold starts.

## 🏗️ Architecture
- **Frontend:** React (Vite), Tailwind CSS, Framer Motion
- **Backend:** Python (FastAPI), Uvicorn
- **Containerization:** Multi-stage Dockerfile
- **Deployment:** Google Cloud Platform (Cloud Run)

## 🚀 Live Demo
The application is currently live and deployed on Google Cloud Run:
**[Aura Footwear Live Deployment](https://aura-footwear-faqin3klqq-uc.a.run.app)**

## 💻 Local Development

### Prerequisites
- Node.js (v20+)
- Python (3.11+)
- Docker (Optional)

### Running Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/anushka326/aura-footwear-website.git
   cd aura-footwear-website
   ```

2. **Frontend Setup:**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

3. **Backend Setup:**
   ```bash
   cd backend
   pip install -r requirements.txt
   uvicorn main:app --reload
   ```

## 🐳 Docker Build

To build and run the multi-stage container locally:

```bash
docker build -t aura-footwear .
docker run -p 8080:8080 aura-footwear
```

Then visit `http://localhost:8080`.

<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=auto&height=100&section=footer" width="100%" />
</div>
