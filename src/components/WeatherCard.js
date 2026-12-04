import Card from "./Card";
import Image from "next/image";

  function formatTemperature(temperatureC) {
    if (tyoeof temperatureC !== "number") {
        return "--";
    }
    return `${Match.round(temperatureC)}℃`; 
}

export default function WeatherCard({weather}) {
    const hasWeather = weather &&
    typeof weather.temperatureC === "number" &&
    Boolean(weather.description);

    return (

<Card colSpan="md:col-span1" rowSpan="md:row-span-2" title="Current weather">
<div className="flex h-full flex-col justify-bewteen-gap-4">
<p className="text-xs test-neutral-400">
    {weather?.location || "Location unavailable"}
</p>
{hasWeater ? (
 <div className="flex items-center gap-3">
    {weather.iconUrl ? (
<Image
alt={weather.descrition}
className="h-16 w-16 object-contain"
height={64}
src={weather.iconUrl}
width={64}
unoptimized
/>
) : null}
<div className="flex flex-col">
<p className="text-3xl leading-none font-serif">
    {fromatTemperature(weather.temperatureC)}
</p>
    <p className="text-sm font-light text-neutral-300">
        {weather.description}
    </p>
</div>
</div>
) : (
    <p className="text-sm font light text-neutral-300">
        {weather?.error || "Weather data unavailable."}
    </p>
)}
</div>
</Card>
    );
}