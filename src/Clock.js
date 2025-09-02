import React, { useState } from 'react';

import './index.css';
const Clock = () => {
    const curtime = new Date().toLocaleTimeString();
    const [Time, setTime] = useState(curtime);
    const update = () => {
        const curtime = new Date().toLocaleTimeString();
        setTime(curtime);
    }
    setInterval(() => {
        update();
    }, 1000);
    return (
        <>
            <div >
                <h1 className="container">Digital Clock</h1>
                <div className="text">{Time}</div>
            </div>

        </>

    )
}

export default Clock