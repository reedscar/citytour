
import './css/Info.css';

function Info({ tourData, setPage, setTourData }) {

    return (
        <div className="info-container">

            <div className="info-header">
                <h1>Your Tour Itinerary</h1>

                <button
                    className="clear-button"
                    onClick={() => {
                        setTourData(null);
                        setPage('tour');
                    }}
                >
                    Clear Itinerary
                </button>
            </div>

            <div className="sites">
                {tourData.stops.map((site, index) => (
                    <div className="site" key={index}>
                        <h2>{index + 1}. {site.name}</h2>

                        <h2>{site.why_visit}</h2>

                        <p>
                            Walking to next stop: {site.minutes_to_next} minutes
                        </p>

                        <p>
                            Suggested visit time: {site.suggested_visit_minutes} minutes
                        </p>
                    </div>
                ))}
            </div>

            <div className="route-summary">
                <div className="summary-card">
                    <h3>Total Walking Time</h3>
                    <p>{tourData.total_walking_minutes} min</p>
                </div>
            </div>

            <div className="notes-card">
                <h3>Tour Notes</h3>
                <p>{tourData.notes}</p>
            </div>

        </div>
    );
}

export default Info;
