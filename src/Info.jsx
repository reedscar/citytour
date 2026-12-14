

function Info({ tourData, setPage }) {

    return(
        <div>
            <p>Tour Itenerary</p>
            <button onClick={() => setPage('tour')}>Clear Itenerary</button>
            <div class="sites">
                {tourData.stops.map((site, index) => (
                    <div className="site" key={index}>
                        <h2>{site.name}</h2>
                        <h2>{site.why_visit}</h2>
                        <h2>{site.minutes_to_next}</h2>
                        <h2>{site.suggested_visit_minutes}</h2>
                    </div>
                ))}
            </div>
            <p>walking minutes: {tourData.total_walking_minutes}</p>
            <p>Notes: {tourData.notes}</p>
            <p>hi</p>
        </div>
    );
}

export default Info;