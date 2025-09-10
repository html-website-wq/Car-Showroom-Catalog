# shellcheck disable=SC2148
cd src || exit
mkdir components
cd components || exit
touch MotherComponent.jsx 959Sport.jsx ColoradoZR2.jsx VeyronSS.jsx
mkdir images styles
touch styles.css
ngrok http 3001
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/your-repo.git
git push -u origin main
git add .github/workflows/deploy.yml
git commit -m "Add GitHub Actions Netlify deploy workflow"
git push origin main