import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
    apiKey: import.meta.env.VITE_GEMINI_API_KEY
});

export async function gemapi({ start, end, hours, n, interests}) {

    const prompt = `You are a city tour planner. Create a walking sightseeing route in {city}.

                    Start location: ${start}
                    End location: ${end}
                    Time available: ${hours} hours
                    Travel mode: walking

                    Rules:
                    - Pick ${n} of the best-known and most worthwhile sights that lie roughly between the start and the end, or only a short detour from the direct route.
                    - Order the stops so the total walking distance is as short as reasonably possible, with no backtracking.
                    - The route must begin at the start location and finish at the end location.
                    - Only include real places that currently exist. If you aren't sure a place exists or is open, leave it out.
                    - Give approximate walking times between stops, and say they are estimates.
                    - Use this: ${interests} to help plan the tour
                    - For every location, provide its actual geographic latitude and longitude.
                    - Coordinates must correspond to the exact attraction, not the general city.
                    - Use decimal degrees.
                    - Longitude and latitude must be separate numeric values.
                    - Do not invent coordinates. If you cannot confidently identify the coordinates, do not include that attraction.

                    Respond with ONLY valid JSON in this shape, with no extra text or markdown:
                    {
                    "stops": [
                        { "name": "",
                          "why_visit": "", 
                          "minutes_to_next": 0, 
                          "suggested_visit_minutes": 0
                           "latitude": 0,
                           "longitude": 0 }
                    ],
                    "total_walking_minutes": 0,
                    "notes": ""
                    }
                    `

    const interaction = await ai.interactions.create({
        model: "gemini-3.5-flash-lite",
        input: prompt,
    });

    const data = JSON.parse(interaction.output_text);

    return data;
}