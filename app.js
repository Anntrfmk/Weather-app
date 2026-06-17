let nowWeather = document.querySelector('.nowWeather');
let fivedays = document.querySelectorAll('.glossy');

async function searchCity() {
    const userCity = document.getElementById('search-input').value.trim();
    if (!userCity) return;
    
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(userCity)}&appid=1e2334ef7ffd8324e2cddfe2927ef2ed&units=metric&lang=ua`;

    try{
        const response = await fetch(url);
        const data = await response.json();
        console.log(data); 

        if (response.ok){
            const iconCode = data.weather[0].icon;
            const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
            nowWeather.innerHTML=`
             <img src="${iconUrl}" alt="${data.weather[0].description}">
             <h1>${Math.round(data.main.temp)}°C</h1>
             <h1>Today</h1>
            `;
        }
    }catch(error){
        console.log("Сталася помилка:", error);
    }
    //5Days
    const url5days = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(userCity)}&appid=1e2334ef7ffd8324e2cddfe2927ef2ed&units=metric&lang=ua`;
 try{
        const response = await fetch(url5days);
        const data = await response.json();
        console.log(data);

        if (response.ok){
             fivedays.forEach((element, index) => {
                const listIndex = index * 8;
        if (data.list[listIndex]) {
            const iconCode = data.list[listIndex].weather[0].icon;
            const iconUrl5days = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
                element.innerHTML = `
            <img class="five" src="${iconUrl5days}" alt="${data.list[listIndex].weather[0].description}">
            <h1 class="small">${Math.round(data.list[listIndex].main.temp)}°C</h1>
              `; 
        }
        });
    }
    }catch(error){
        console.log("Сталася помилка:", error);
    }
}
let search = document.querySelector('.btn');
search.addEventListener('click', () =>{
    searchCity();
});

//timezone
//data.temp, data.list[0].main.temp
//data.clouds
//data.rain

//data.weather.id
//data.weather.description
//data.weather.icon, data.list[0].weather[0].icon
//data.weather.main