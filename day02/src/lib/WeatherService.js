 
export const WeatherService = {
    getWeatherByLocation: async function (locationPath = []) {
        const apiKey = process.env.OPENWEATHER_API_KEY
        let searchQuery = "Yangon";

        if (locationPath.length > 0) {
            searchQuery = locationPath[locationPath.length - 1];
        }

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${searchQuery}&units=metric&appid=${apiKey}`,
            {
                method: "GET",
                headers: {
                    "Context-Type": "application/json",
                },
                next: { revalidate: 60 }
            }
        );
        if (!response.ok) return null;

        return response.json();
    }
}