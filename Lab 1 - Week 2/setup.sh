# shellcheck disable=SC2148
npm create vite@latest car-showroom --template react
cd car-showroom || exit
rm -rf node_modules dist
npm install @vitejs/plugin-react --save-dev
npm run dev -- --port=3000
npm run build
npx vite --port=3000
brew install ngrok/ngrok/ngrok
ngrok config add-authtoken YOUR_AUTHTOKEN