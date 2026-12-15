import { gemapi } from './tour_route'
import { useState } from 'react'
import Info from './Info'
import './css/Tour.css'

function Tour({ setTourData, setPage }) {

    const [errText, setErrText] = useState("");
    const [start, setStart] = useState("");
    const [end, setEnd] = useState("");
    const [n, setN] = useState("");
    const [hours, setHours] = useState("");
    const [interests, setInterests] = useState("");

    async function handleSubmit(event) {

        event.preventDefault();

        try {
            const data = await gemapi({
                start: start,
                end: end,
                hours: hours,
                n: n,
                interests: interests
            });
            setTourData(data);
            setPage('info');
        } catch (err) {
            setErrText("Error: " + err.message);
        }
    }


    return (
        <div className='tour-container'>
            <h2>Create Your Tour!</h2>
            <p>Tell us what kind of experience you're looking for :)</p>
            
            <form onSubmit={handleSubmit}>
                
                <label>What is your start location?</label>
                <input 
                    type='text'
                    value={start}
                    onChange={(event) => setStart(event.target.value)}
                    placeholder='Example: Colosseum, Rome'
                    required
                />
                <label>What is your end location?</label>
                <input 
                    type='text'
                    value={end}
                    onChange={(event) => setEnd(event.target.value)}
                    placeholder='Example: Trevi Fountain, Rome'
                    required
                />
                <label>How many stops do you want to make?</label>
                <input 
                    type='text'
                    value={n}
                    onChange={(event) => setN(event.target.value)}
                    placeholder='Example: 5'
                    required
                />
                <label>How many hours do you have?</label>
                <input 
                    type='text'
                    value={hours}
                    onChange={(event) => setHours(event.target.value)}
                    placeholder='Example: 8'
                    required
                />
                <label>What are you interested in?</label>
                <textarea 
                    value={interests}
                    onChange={(event) => setInterests(event.target.value)}
                    placeholder="History, museums, food..."
                />

                <button type='submit' className='submit-button'>
                    Generate Tour!
                </button>

            </form>

            <p className='error-text'>{errText}</p>
        </div>
    );
}

export default Tour;