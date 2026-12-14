import { gemapi } from './tour_route'
import { useState } from 'react'

function App() {
    const [text, setText] = useState("");

    async function handleClick() {
        try {
            setText(await gemapi());
        } catch (err) {
            setText("Error: " + err.message);
        }
    }

    return (
        <div>
            <button onClick={handleClick}>Ask Gemini</button>
            <p>{text}</p>
            <p>hi</p>
        </div>
    );
}

export default App;