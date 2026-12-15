import "./css/Home.css"
import { MapPin, Sparkles, Footprints } from 'lucide-react'

function Home() {
    return (
        <div>
            <div className="main-part">
                <h2>Discover more. Walk even further!</h2>
                <p>Create personalized walking tours, wherever you may be</p>
                <p>Click "tour" on the top to get started...</p>
            </div>
            <div>
                <div className="step-card">
                    <MapPin size={30} className="step-icon" />
                    <h2>1. Choose</h2>
                    <p>Pick your starting and ending locations</p>
                </div>
                <div className="step-card">
                    <Sparkles size={30} className="sparkles-icon" />
                    <h2>2. Generate</h2>
                    <p>AI creates a personalized route</p>
                </div>
                <div className="step-card">
                    <Footprints size={30} className="footprints-icon" />
                    <h2>3. Explore</h2>
                    <p>Visit attractions and discover the city</p>
                </div>
            </div>
        </div>
    );
}

export default Home;