
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

window.addEventListener('error', (event) => {
  console.error("Global captured error:", event.error);
  if (rootElement.innerHTML === "") {
    rootElement.innerHTML = `
      <div style="padding: 20px; color: red; font-family: sans-serif;">
        <h2>Startup Error</h2>
        <p>${event.error?.message || "An unknown error prevented the app from starting."}</p>
        <p>Please check the console for more details.</p>
      </div>
    `;
  }
});

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
