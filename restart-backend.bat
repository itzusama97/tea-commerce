@echo off
echo Stopping any existing Node.js processes...
taskkill /f /im node.exe 2>nul

echo Starting backend server...
cd backend
npm start