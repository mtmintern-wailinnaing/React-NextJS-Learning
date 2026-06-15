 
  
import { WeatherService } from "@/lib/WeatherService";
import Link from "next/link";

export default async function DynamiWeatherPage({ params }) {
    const gotParams = await params;
    const locationPath = gotParams.location || [];
    console.log('locationpath', gotParams.location)
    const weather = await WeatherService.getWeatherByLocation(locationPath);

    if (!weather) {
        return (
            <div className="max-w-md mx-auto mt-12 p-6 bg-red-50 text-red-700 rounded-2xl border border-red-200 text-center">
                <h2 className="text-xl font-bold">Somthing is Wrong...</h2>
                <p className="text-sm mt-2">
                    <strong>{locationPath.join(" / ")}</strong>  can not able to find weather data...
                </p>
            </div>
        )
    }

    return (
        <>
        <div>
                <Link href="https://openweathermap.org/api" target="_blank" className="text-sm text-red-300">Testing API From https://openweathermap.org/api</Link>

        </div>
            <div className="max-w-md mx-auto mt-12 p-6 bg-linear-to-br from-yellow-800 to-green-950 text-white rounded-3xl shadow-2xl border border-slate-700">
                <div className="text-[11px] text-slate-400 uppercase tracking-widest mb-2 font-mono">
                    Tesing / weather / {locationPath.map((path) => <span key={path} className="text-amber-400">{path} / </span>)}
                </div>
                <div className="flex flex-wrap gap-2 mb-6 justify-center">
                    <Link href="/dashboard/weather" className={`px-3 py-1 text-xs rounded-full border ${locationPath.length === 0 ? "bg-amber-500 border-amber-500 text-slate-950 font-bold" : "border-slate-600 hover:bg-slate-800"}`}>
                        Yangon (DIV)
                    </Link>
                    <Link href="/dashboard/weather/mandalay" className={`px-3 py-1 text-xs rounded-full border ${locationPath.includes("mandalay") ? "bg-amber-500 border-amber-500 text-slate-950 font-bold" : "border-slate-600 hover:bg-slate-800"}`}>
                        Mandalay (DIV)
                    </Link>
                    <Link href="/dashboard/weather/taunggyi" className={`px-3 py-1 text-xs rounded-full border ${locationPath.includes("taunggyi") ? "bg-amber-500 border-amber-500 text-slate-950 font-bold" : "border-slate-600 hover:bg-slate-800"}`}>
                        Taunggyi (DIV)
                    </Link>
                    <Link href="/dashboard/weather/yangon/kamayut" className={`px-3 py-1 text-xs rounded-full border ${locationPath.includes("kamayut") ? "bg-amber-500 border-amber-500 text-slate-950 font-bold" : "border-slate-600 hover:bg-slate-800"}`}>
                        Kamayut (City)
                    </Link>
                    <Link href="/dashboard/weather/yangon/meiktila" className={`px-3 py-1 text-xs rounded-full border ${locationPath.includes("meiktila") ? "bg-amber-500 border-amber-500 text-slate-950 font-bold" : "border-slate-600 hover:bg-slate-800"}`}>
                        Meiktila (City)
                    </Link>
                </div>
                <p className="text-red-400 text-sm p-2">Just Testing Dynamic Routing And Fetching Data Blah Blah...Look at the url</p>
            </div>

            <div className="max-w-md mx-auto mt-12 p-6 bg-linear-to-br from-green-700 to-amber-400 text-white rounded-3xl shadow-2xl">
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h1 className="text-2xl font-bold tracking-wide">{weather.name}</h1>
                        <p className="text-xs text-blue-200 capitalize mt-1">{weather.weather[0].description}</p>
                    </div>
                    <img
                        src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                        alt="Weather Icon"
                        className="w-16 h-16"
                    />
                </div>
                <div className="text-center my-6">
                    <h2 className="text-6xl font-extrabold font-mono inline-block relative">
                        {Math.round(weather.main.temp)}
                        <span className="text-2xl font-normal absolute -top-2 -right-6">°C</span>
                    </h2>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-blue-500/30 text-sm">
                    <div className="bg-white/10 p-3 rounded-xl backdrop-blur-sm text-center">
                        <p className="text-blue-200 text-xs mb-1">Humidity  : </p>
                        <p className="font-bold text-lg font-mono">{weather.main.humidity}%</p>

                    </div>
                    <div className="bg-white/10 p-3 rounded-xl backdrop-blur-sm text-center">
                        <p className="font-bold text-lg font-mono">{weather.wind.speed} m/s</p>
                        <p className="text-blue-200 text-xs mb-1"> Wind Speed  : </p>
                    </div>
                </div>
                <p className="text-[10px] text-black text-center mt-6 italic">
                    Weather Live  data successfully fetched From OpenWeatherMap API (usin api key)
                </p>
            </div>
        </>
    )
}