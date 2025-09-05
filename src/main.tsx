import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.js';
import { store } from './redux/store.js';
import { BrowserRouter } from "react-router";
import { Provider } from 'react-redux';

const root = document.getElementById("root");

if(root) {
  createRoot(root).render(
    <BrowserRouter>
      <Provider store={store}>
        <App />
      </Provider>
    </BrowserRouter>
  );
}
