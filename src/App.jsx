import { gemapi } from './tour_route'
import { useState } from 'react'

function App() {
    const [text, setText] = useState({
        "stops": [
                { "name": "",
                    "why_visit": "",
                    "minutes_to_next": 0,
                    "suggested_visit_minutes": 0 }
                ],
            "total_walking_minutes": 0,
            "notes": ""
    });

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
            <div class="sites">
                {text.stops.map((site, index) => (
                    <div className="site" key={index}>
                        <h2>{site.name}</h2>
                        <h2>{site.why_visit}</h2>
                        <h2>{site.minutes_to_next}</h2>
                        <h2>{site.suggested_visit_minutes}</h2>
                    </div>
                ))}
            </div>
            <p>walking minutes: {text.total_walking_minutes}</p>
            <p>Notes: {text.notes}</p>
            <p>hi</p>
        </div>
    );
}

export default App;