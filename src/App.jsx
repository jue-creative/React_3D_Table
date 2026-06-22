import React, { useState } from 'react';
import PeriodicTable3D from './components/PeriodicTable3D';
import './App.css';

function App() {
    const [layout, setLayout] = useState('table'); 

    return (
        <div>
            <PeriodicTable3D currentLayout={layout} /> 

            <div id="menu">
                <button onClick={() => setLayout('table')}>TABLE</button>
                <button onClick={() => setLayout('sphere')}>SPHERE</button>
                <button onClick={() => setLayout('helix')}>HELIX</button>
                <button onClick={() => setLayout('grid')}>GRID</button>
            </div>
        </div>
    );
}

export default App;