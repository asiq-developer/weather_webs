
import './App.css';
import search_icon from './assets/search (1).png'
import humidity_icon from './assets/humidity.png'
import sun_icon from './assets/sun.png'
import rain_Icon from './assets/rainy-day.png'
import cloud_Icon from './assets/cloudy.png'
import { useState } from 'react';
import snow_Icon from './assets/snow.png'
import wind_icon from './assets/wind.png'
import drizzle_Icon from './assets/humidit.png'
import weather from './assets/weather-news.png'
import moon from './assets/moon.png'
import rainn from './assets/rainy.png'
import humidityn from './assets/night.png'



const Weatherdetails = ({ icon, temp, city, country, lat, lon, wind, humidity }) => {
  return (
    <>
      <div className='image'>
        <img className='weather_img' src={icon} alt='weather icon' />
      </div>
      <div className='temp'>{temp}℃</div>
      <div className='location'>{city}</div>
      <div className='country'>{country}</div>
      <div className='cord'>
        <div>
          <span className='lat'>Latitude:</span>
          <span>{lat}</span>
        </div> 
        <div>
          <span className='lat'>Longitude:</span>
          <span>{lon}</span>
        </div>
      </div>
      <div className='data-container'>
        <div className='element'>
          <img src={humidity_icon} alt='humidity icon' className='icon' />
          <div className='data'>
            <div className='humidity-percent'>{humidity}%</div>
            <div className='text'>Humidity</div>
          </div>
        </div>
        <div className='element'>
          <img src={wind_icon} alt='wind icon' className='icon' />
          <div className='data'>
            <div className='wind_percent'>{wind} m/s</div>
            <div className='text'>Wind Speed</div>
          </div>
        </div>
      </div>
    </>
  );
};

function App() {
  const [icon, setIcon] = useState(weather);
  const [temp, setTemp] = useState(0);
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('IN');
  const [lat, setLat] = useState(0);
  const [lon, setLon] = useState(0);
  const [humidity, setHumidity] = useState(0);
  const [wind, setWind] = useState(0);
  const [text, setText] = useState('');
  const [cityNotFound, setCityNotFound] = useState(false);
  const [loading, setLoading] = useState(false);

  const weatherIconMap = {
    "01d": sun_icon,
    "01n": moon,
    "02d": cloud_Icon,
    "02n": cloud_Icon,
    "03d": drizzle_Icon,
    "03n": drizzle_Icon,
    "04d": drizzle_Icon,
    "04n": humidityn,
    "09d": rain_Icon,
    "09n": rainn,
    "10d": rain_Icon,
    "10n": rainn,
    "13d": snow_Icon,
    "13n": snow_Icon,
  };

  const search = async () => {
    setLoading(true);
    setCityNotFound(false);

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${text}&appid=aea0a68727a97280cced847da9dee669&units=metric`;

    try {
      const res = await fetch(url);
      const data = await res.json();

      if (data.cod === "404") {
        setCityNotFound(true);
        setLoading(false);
        return;
      }

      setHumidity(data.main.humidity);
      setWind(data.wind.speed);
      setTemp(Math.floor(data.main.temp));
      setCity(data.name);
      setCountry(data.sys.country);
      setLat(data.coord.lat);
      setLon(data.coord.lon);

      const weatherIconCode = data.weather[0].icon;
      console.log("Weather Icon Code:", weatherIconCode);

      const iconImg = weatherIconMap[weatherIconCode];
      if (!iconImg) {
        console.warn(`No icon found for code ${weatherIconCode}, using default`);
      }
      setIcon(iconImg || sun_icon);

    } catch (error) {
      console.error("Error fetching weather:", error);
      setCityNotFound(true);
    } finally {
      setLoading(false);
    }
  };

  const handleCity = (e) => {
    setText(e.target.value);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      search();
    }
  };

  return (
    <div className="container">
      <div className='input_container'>
        <input
          onChange={handleCity}
          type='text'
          className='cityInput'
          value={text}
          placeholder='Search city'
          onKeyDown={handleKeyDown}
        />
        <img
          onClick={search}
          className='search_icon_img'
          src={search_icon}
          alt='Search icon'
        />
      </div>

      {loading && <div className="loading">Loading...</div>}
      {cityNotFound && <div className="error">City not found</div>}

      {!cityNotFound && !loading && (
        <Weatherdetails
          icon={icon}
          temp={temp}
          city={city}
          country={country}
          humidity={humidity}
          wind={wind}
          lat={lat}
          lon={lon}
        />
      )}
    </div>
  );
}

export default App;















// import './App.css';
// import search_icon from './assets/search (1).png'
// import humidity_icon from './assets/humidity.png'
// import sun_icon from './assets/sun.png'
// import rain_Icon from './assets/rainy-day.png'
// import cloud_Icon from './assets/cloudy.png'
// import { useState } from 'react';
// import snow_Icon from './assets/snow.png'
// import wind_icon from './assets/wind.png'
// import drizzle_Icon from './assets/humidit.png'

// const Weatherdetails = ({icon ,  temp , city , country , lat , lon
//    , wind , humidity 
// }) => {

//   return ( 
//   <>
//   <div className='image'>
//     <img className='weather_img'
//      src={icon}
//      alt='' />

//   </div>
//   <div className='temp'>{temp}℃</div>
//     <div className='location'>{city}</div>
//       <div className='country'>{country}</div>
//       <div className='cord'>
//         <div>
//           <span className='lat'>latitude</span>
//           <span>{lat}</span>
//         </div>

//         <div>
//           <span className='lat'>longitude</span>
//           <span>{lon}</span>
//         </div>
//       </div>
//       <div className='data-container'>
//         <div className='element'>
//           <img src={humidity_icon} alt='' className='icon' />

//            <div className='data' >
//             <div className='humidity-percent'>{humidity}%6

//             </div>
//             <div className='text'>Humidity</div>
//            </div>



//         </div>

//          <div className='element'>
//           <img src={wind_icon} alt='' className='icon' />

//            <div className='data' >
//             <div className='wind_percent'>{wind}

//             </div>
//             <div className='text'>Wind speed</div>
//            </div>



//         </div>

//       </div>
//   </>
//   )

// }



// function App() {

//   const [ icon , setIcon ] = useState(snow_Icon)
//   const [temp , setTemp] = useState(0)
//   const [ city , setCity ] = useState('madurai') 
//    const [ country , setCountry ] = useState('sdv') 
//    const [ lat , setLat ] = useState(0);
//    const [ log , setLog ] = useState(0);
//    const [ humidity , setHumidity ] = useState(0);
//    const  [ wind , setWind ] = useState(0)
//    const [ text , setText] = useState("Madurai")
//    const [ cityNotFound , setCityNotFound ] = useState(false)
//    const [ loading , setLoading ] = useState(false)

//    const weatherIconMap = {
//     "01d":sun_icon,
//     "01n":sun_icon,
//     "02d":cloud_Icon,
//     "02n":cloud_Icon,
//     "03d":drizzle_Icon,
//     "03n":drizzle_Icon,
//     "04d":drizzle_Icon,
//     "04n":drizzle_Icon,
//     "09d":rain_Icon,
//     "09n":rain_Icon,
//     "10d":rain_Icon,
//     "10n":rain_Icon,
//     "13d":snow_Icon,
//     "13n":snow_Icon,
//    }

//    const search = async () => {
//   let url = `https://api.openweathermap.org/data/2.5/weather?q=${text}
//   &appid=aea0a68727a97280cced847da9dee669&units=metric`


// try{
//   let res = await fetch(url);
//   let data = await res.json();
//   console.log(data)
//   if(data.cod == "404"){
//     console.error("City Not Found")
//     setCityNotFound(true)
//     setLoading(false)
//     return
//   }

//   setHumidity(data.main.humidity);
//   setWind(data.wind.speed);
//   setTemp(Math.floor(data.main.temp));
//   setCity(data.name)
//   setCountry(data.sys.country)
//   setLat(data.coord.lat);
//   setLog(data.coord.lon);

//   const weatherIconCode = data.weather[0].icon;

//   setIcon(weatherIconCode[weatherIconCode] || sun_icon)



// }
// catch(error){
//   console.log(error.message)

// }
// finally{
//   setLoading(false)

// }
//    }

// const handleCity = (e) => {
//   setText(e.target.value)

// }

// const handleKeyDown = (e) => {
//   if (e.key === "Enter"){
//     search();
//   }

// }


//   return (
//     <div className="container ">
//       <div className='input_container'>
      
        
//         <input onChange={handleCity}
//          type='text'
//           className='cityInput'
//            value={text}
//             placeholder='search city'
//             onKeyDown={handleKeyDown} />
            
//              <img
//              onClick={()=>search()}
//              className='search_icon_img' src={search_icon} alt='' />
//       </div>
//         <Weatherdetails icon={icon} temp={temp} city={city} 
//         country={country} humidity={humidity} wind={wind} />
    
//     </div>
//   );
// }

// export default App;
