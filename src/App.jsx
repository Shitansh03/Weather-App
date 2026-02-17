import React, { useState } from "react";
import thunderstorm from './assets/gifs/thunderstorm.gif'
import clear from './assets/gifs/clear.gif'
import rain from './assets/gifs/rain.gif'
import snow from './assets/gifs/snow.gif'
import clouds from './assets/gifs/clouds.gif'
import drizzle from './assets/gifs/drizzle.gif'
import fog from './assets/gifs/fog.gif'
import tornado from './assets/gifs/tornado.gif'

import sunriseGif from './assets/gifs/sunriseGif.gif'
import sunsetGif from './assets/gifs/sunsetGif.gif'
import humidityGif from './assets/gifs/humidityGif.gif'
import visibilityGif from './assets/gifs/visibilityGif.gif'
import windGif from './assets/gifs/windGif.gif'


const App = () => {

  const gifMap = {
    thunderstorm: thunderstorm,
    rain: rain,
    snow: snow,
    clouds: clouds,
    clear: clear,
    drizzle: drizzle,
    fog: fog,
    tornado: tornado,
  };




  const [place, setPlace] = useState("");
  const [searchWeather, setSearchWeather] = useState(false)

  const [placeName, setPlaceName] = useState(null);
  const [weatherImg, setWeatherImg] = useState(null);
  const [temp, setTemp] = useState(null);
  const [description, setDescription] = useState(null);
  const [humidity, setHumidity] = useState(null);
  const [speed, setSpeed] = useState(null);
  const [visibility, setVisibility] = useState(null);
  const [sunrise, setSunrise] = useState(null);
  const [sunset, setSunset] = useState(null);
  const [feels_like, setFeels_like] = useState(null);
  const [pressure, setPressure] = useState(null);


  const showWeather = async () => {
    setSearchWeather(true)

    const weatherApi = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${place}&appid=c80bbb8536bcef817b6faa20d5f4a269&units=metric`)
    const a = await weatherApi.json()
    
    setPlaceName(a.name)
    setWeatherImg(a.weather[0].icon)
    setTemp(a.main.temp)
    setDescription(a.weather[0].main.toLowerCase())
    setHumidity(a.main.humidity)
    setSpeed(a.wind.speed)
    setVisibility(a.visibility)

    setFeels_like(a.main.feels_like)
    setPressure(a.main.pressure)


    //to ye sunriseTime and sunsetTime dono same hi tarike se work karenge so from the next time dono me se koi ek way se code likhna 
    const sunriseTime = new Date(a.sys.sunrise * 1000)
    setSunrise(`${sunriseTime.toLocaleDateString()}, ${sunriseTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`)

    const sunsetTime = new Date(a.sys.sunset * 1000)
    setSunset(
      sunriseTime.toLocaleString([], {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      }))


  }

  return (
    <div>
      {
        searchWeather
          ?
          <div className="h-screen w-screen flex items-center justify-center">
            <div className="h-[90vh] w-[40%] bg-gray-50 flex flex-col justify-around">
              <div className=" flex flex-col gap-6 justify-evenly items-center">
                <p className="font-bold text-4xl">Weather App</p>
                <button className="bg-blue-500 rounded-2xl w-30" onClick={() => setSearchWeather(false)}>
                  New Search
                </button>
              </div>

              <div className="flex flex-col gap-5">
                <p className="text-3xl font-bold">{placeName}</p>
                <div className="flex flex-col items-center">
                  <img
                    src={gifMap[description] || gifMap["clear"]} // fallback GIF agar match na ho
                    alt="weather icon"
                    className="w-50 h-25"
                  />
                  <p className="text-5xl text-gray-600">{temp}&#176;C</p>
                  <p className="font-bold ">{description}</p>
                </div>
              </div>

              <div className="flex justify-evenly items-center">
                <div className="flex flex-col">
                  <img src={humidityGif} 
                    alt="humidity icon"
                    className="w-20 h-20">
                    </img>
                  <p className="font-bold">Humidity</p>
                  <p className="flex justify-center">{humidity} %</p>
                </div>
                <div className="flex flex-col items-center">
                  <img src={windGif} 
                    alt="wind icon"
                    className="w-20 h-20"></img>
                  <p className="font-bold">Wind</p>
                  <p className="flex justify-center">{speed} m/s</p>
                </div>
                <div className="flex flex-col items-center">
                  <img src={visibilityGif} 
                    alt="visibility icon"
                    className="w-20 h-20"></img>
                  <p className="font-bold">Visibility</p>
                  <p className="flex justify-center">{visibility} km</p>
                </div>
              </div>

              <div className="flex justify-evenly items-center gap-3">
                <div className="flex flex-col items-center">
                  <img src={sunriseGif} 
                    alt="sunrise icon"
                    className="w-20 h-20"></img>
                  <h1 className="flex items-center justify-center font-bold">Sunrise</h1>
                  <p>{sunrise}</p>
                </div>

                <div className="flex flex-col items-center">
                  <img src={sunsetGif} 
                    alt="sunset icon"
                    className="w-20 h-20"></img>
                  <h1 className="flex items-center justify-center font-bold">Sunset</h1>
                  <p>{sunset}</p>
                </div>
              </div>

              <div className="flex flex-col justify-evenly items-center">
                <div className="flex gap-2">
                  <p className="font-bold">Feels Like:</p>
                  <p>{feels_like}&#176;C</p>
                </div>
                <div className="flex gap-2">
                  <p className="font-bold">Pressure:</p>
                  <p>{pressure}hPa</p>
                </div>
              </div>
            </div>
          </div>




          :
          //weather false hai to pure screen pr ye dikhega and starting me false hai to yehi hi dikhega
          <div className="h-screen w-full flex justify-center items-center bg-black">
            {/* Card */}
            <div className="h-[20%] flex flex-col justify-evenly items-center bg-amber-300 p-6 rounded-lg shadow-lg space-y-4 w-80">
              <p className="text-2xl font-bold">Weather App</p>
              <input
                type="text"
                placeholder="Enter City or Country (min 3 letters)"
                onChange={(e) => setPlace(e.target.value)}
                className="px-4 py-2 w-[90%] rounded border border-gray-400"
              />
              <button onClick={showWeather} className="bg-purple-500 text-white px-6 py-2 rounded w-1/2">
                Get Weather
              </button>
            </div>
          </div>
      }
    </div>
  )

}
export default App;
