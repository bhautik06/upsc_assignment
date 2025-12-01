import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import './assets/styles/main.scss';

// Pages
import Home from './views/Home';

function App() {

    return (
        <div className="App">
            {/* Main Content */}
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="*" element={<Navigate to="/" />} />
            </Routes>
        </div>
    );
}

export default App;
