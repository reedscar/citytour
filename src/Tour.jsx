import { gemapi } from './tour_route'
import { useState } from 'react'
import Info from './Info'

function Tour({ setTourData, setPage }) {

    const [errText, setErrText] = useState("");
    setTourData(null);

    async function handleClick() {
        try {
            setTourData(await gemapi());
            setPage('info');
        } catch (err) {
            setErrText("Error: " + err.message);
        }
    }


    return (
        <div>
            <button onClick={handleClick}>press to do request</button>
            <p>{errText}</p>
        </div>
    );
}

export default Tour;