
import { useEffect, useRef } from "react";
import mapboxgl from "mapbox-gl";
import "./css/Gps.css";
import "mapbox-gl/dist/mapbox-gl.css";

function Gps({ tourData }) {
    const mapContainerRef = useRef(null);
    const mapRef = useRef(null);

    console.log("Tour data:", tourData);

    useEffect(() => {
        if (!tourData || !mapContainerRef.current) {
            return;
        }

        const token = import.meta.env.VITE_MAPBOX_TOKEN;

        if (!token) {
            console.error("Mapbox token is missing!");
            return;
        }

        mapRef.current = new mapboxgl.Map({
            accessToken: token,
            container: mapContainerRef.current,
            style: "mapbox://styles/mapbox/dark-v11",
            center: [
                tourData.stops[0].longitude,
                tourData.stops[0].latitude
            ],
            zoom: 13
        });

        mapRef.current.addControl(
            new mapboxgl.NavigationControl(),
            "top-right"
        );

        mapRef.current.addControl(
            new mapboxgl.GeolocateControl({
                positionOptions: {
                    enableHighAccuracy: true
                },
                trackUserLocation: true,
                showUserHeading: true
            }),
            "top-right"
        );

        mapRef.current.on("load", async () => {
            // Get coordinates from tour stops
            const coordinates = tourData.stops
                .map(site => `${site.longitude},${site.latitude}`)
                .join(";");
            
            // ask mapbox for walking directions
            const url = `https://api.mapbox.com/directions/v5/mapbox/walking/${coordinates}?geometries=geojson&overview=full&steps=true&access_token=${token}`;

            try {
                const response = await fetch(url);
                const data = await response.json();

                if (data.code !== "Ok") {
                    console.error("Routing error:", data.message);
                    return
                }

                const route = data.routes[0];

                // draw the walking route
                mapRef.current.addSource("walking-route", {
                    type: "geojson",
                    data: {
                        type: "Feature",
                        properties: {},
                        geometry: route.geometry
                    }
                });

                mapRef.current.addLayer({
                    id: "walking-route-line",
                    type: "line",
                    source: "walking-route",
                    layout: {
                        "line-join": "round",
                        "line-cap": "round"
                    },
                    paint: {
                        "line-color": "#65D6A1",
                        "line-width": 5
                    }
                });

                // add markers for each stop
                tourData.stops.forEach((site, index) => {
                    new mapboxgl.Marker({ color: "#65D6A1" })
                        .setLngLat([site.longitude, site.latitude])
                        .setPopup(
                            new mapboxgl.Popup().setText(
                                `${index + 1}. ${site.name}`
                            )
                        )
                        .addTo(mapRef.current);
                });

                // Zoom map to show the entire route
                const bounds = new mapboxgl.LngLatBounds();

                route.geometry.coordinates.forEach(coord => {
                    bounds.extend(coord);
                });

                mapRef.current.fitBounds(bounds, {
                    padding: 60
                });
            
            } catch (error) {
                console.errpr("Could not get walking diredtions", error);
            }
        });

        return () => {
            mapRef.current?.remove();
            mapRef.current = null;
        };

    }, [tourData]);

    if (!tourData) {
        return (
            <div className="noinfo">
                <h2>No map information</h2>
                <p>Please generate a tour before viewing the map.</p>
            </div>
        );
    }

    return (
        <div className="gps-page">
            <h1>Explore Your Route</h1>
            <div
                ref={mapContainerRef}
                className="map-container"
            />
        </div>
    );
}

export default Gps;
