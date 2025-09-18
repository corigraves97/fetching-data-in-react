import * as weatherService from './services/weatherService.js'
import WeatherSearch from './components/WeatherSearch/WeatherSearch.jsx'
import WeatherDetails from './components/WeatherDetails/WeatherDetails.jsx'
import { useState, useEffect } from 'react'

const App = () => {
  const [weather, setWeather] = useState({})
  const fetchData = async (city) => {
    const data = await weatherService.show(city)
    const newWeatherState = {
      location: data.location.name,
      temperature: data.current.temp_f,
      condition: data.current.condition.text,
    }
    setWeather(newWeatherState)
  } 
  console.log('State:', weather)
  useEffect(() => {
    const fetchDefaultData = async () => {
      const data = await weatherService.show('New York')
      const newWeatherState = {
        location: data.location.name,
        temperature: data.current.temp_f,
        condition: data.current.condition.text,
      }
      setWeather(newWeatherState)
    }
    fetchDefaultData()
  }, [])
  return (
    <main>
      <h1>Hello world!</h1>
      <WeatherSearch />
      <WeatherDetails weather={weather} />
    </main>
  );
}

export default App
