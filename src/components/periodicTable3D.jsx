import React, { useState, useEffect, useRef } from 'react';
import { tableData } from '../data'; 

function PeriodicTable3D({ currentLayout }) {
    const [positions, setPositions] = useState([]);
    const [rotation, setRotation] = useState({ x: -15, y: 15 });
    const [zoom, setZoom] = useState(1300);
    const isDragging = useRef(false);
    const previousMousePosition = useRef({ x: 0, y: 0 });

    useEffect(() => {
        if (!tableData || tableData.length === 0) return;
        const totalElements = tableData.length;

        const newPositions = tableData.map((data, index) => {
            let x = 0, y = 0, z = 0;
            let rx = 0, ry = 0, rz = 0;

            if (currentLayout === 'table') {
             
                x = (data[3] * 140) - 1330;
                y = (data[4] * 180) - 1000;
                z = 0;
            } else if (currentLayout === 'sphere') {
               
                const phi = Math.acos(-1 + (2 * index) / totalElements);
                const theta = Math.sqrt(totalElements * Math.PI) * phi;
                const radius = 550;

                x = radius * Math.sin(phi) * Math.sin(theta);
                y = radius * Math.cos(phi);
                z = radius * Math.sin(phi) * Math.cos(theta);

                ry = (theta * 180) / Math.PI;
                rx = ((phi * 180) / Math.PI) - 90;
            } else if (currentLayout === 'helix') {
               
                const theta = index * 0.175 + Math.PI;
                const radius = 550; 
                x = radius * Math.sin(theta);
                y = (index * 14) - 800; 
                z = radius * Math.cos(theta);

                ry = (theta * 180) / Math.PI;
            } else if (currentLayout === 'grid') {
                x = ((index % 5) * 360) - 720;
                y = (Math.floor((index % 25) / 5) * 360) - 720;
                z = (Math.floor(index / 25) * 600) - 1000;
            }

            return { 
                x, y, z, rx, ry, rz, 
                symbol: data[0], 
                name: data[1], 
                weight: data[2], 
                id: index 
            };
        });

        setPositions(newPositions);
    }, [currentLayout]);

    const handleMouseDown = (e) => {
        isDragging.current = true;
        previousMousePosition.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseMove = (e) => {
        if (!isDragging.current) return;
        const deltaX = e.clientX - previousMousePosition.current.x;
        const deltaY = e.clientY - previousMousePosition.current.y;

        setRotation((prev) => ({
            x: prev.x - deltaY * 0.15,
            y: prev.y + deltaX * 0.15
        }));

        previousMousePosition.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseUp = () => {
        isDragging.current = false;
    };

    const handleWheel = (e) => {
        setZoom((prev) => Math.min(Math.max(prev + e.deltaY * 0.8, 200), 4000));
    };

    return (
        <div 
            className="scene-3d-container"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onWheel={handleWheel}
        >
            <div 
                className="world-3d"
                style={{
                    transform: `translateZ(${-zoom}px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`
                }}
            >
                {positions.map((pos) => (
                    <div
                        key={pos.id}
                        className="element-3d"
                        style={{
                            
                            transform: `translate3d(${pos.x}px, ${pos.y}px, ${pos.z}px) rotateY(${pos.ry}deg) rotateX(${pos.rx}deg)`
                        }}
                    >
                        <div className="number">{pos.id + 1}</div>
                        <div className="symbol">{pos.symbol}</div>
                        <div className="details">{pos.name}<br />{pos.weight}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default PeriodicTable3D;