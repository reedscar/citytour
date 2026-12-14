import { useState } from 'react';
import Tour from './Tour';
import Info from './Info';

function App() {

    // Keep track of the current page
    const [page, setPage] = useState('tour')

    // Keep Gemini response saved
    const [tourData, setTourData] = useState(null)

    return (
        <div>

            <nav>
                <button onClick={() => setPage('home')}>
                    Home
                </button>

                <button onClick={() => setPage('GPS')}>
                    GPS
                </button>

                <button onClick={() => {
                    
                    // this will only set the page to tour if data is empty
                    if (tourData) {
                        setPage('info');
                    } else {
                        setPage('tour');
                    }}}>

                    Tour
                </button>
            </nav>

            {page === 'tour' && <Tour 
                setTourData={setTourData}
                setPage={setPage} 
                />}

            {page === 'info' && tourData && <Info 
                tourData={tourData}
                setPage={setPage}
            />}
        </div>
    )
}

export default App;