.env
MONGO_URI=mongodb+srv://kinu:kinu@itp-59-kinu.8art6py.mongodb.net/?appName=itp-59-kinu
PORT=5001

.env.example
MONGO_URI=your_mongodb_atlas_connection_string_here
PORT=5000

frontend .env
REACT_APP_API_URL=http://localhost:5001

.env.example
REACT_APP_API_URL=http://localhost:5000
VITE_API_URL=http://localhost:5001
VITE_API_URL=http://localhost:5000

Render

Set Root Directory: backend
Build Command: npm install
Start Command: npm start / node server.js
MONGODB_URI: Your MongoDB Atlas connection string

Netlify
Set Base directory: frontend
Build command: npm run build (if using CRA) or vite build (if switched to Vite)
Publish directory: build (CRA) or dist (Vite)
Add VITE_API_URL = https://your-app.onrender.com (your Render backend URL)
Vite → dist
Create React App → build


# Backend
cd backend
npm install
# add your MongoDB URI to .env
npm run dev

# Frontend (new terminal)
cd frontend
npm install
npm run dev

git init
git remote add origin https://github.com/IT24100104/Labtest.git
git remote set-url origin https://github.com/IT24100104/Labtest.git
git add .
git commit -m "Initial commit"
git branch -M main
git push -u origin main
git push -u origin master

divethihankantharooban@gmail.com
sathirasathira109@gmail.com
Kinukshan123

git qazqwe123$%^
mongo Kinukshan123

