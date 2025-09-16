const api_key =  "your_api_key";
const tem = document.getElementById("temp");
const image = document.querySelector("img"); 


async function lookWeather() {
    const inp = document.querySelector("input").value.trim();
    const city = inp.slice(0, -3).toLowerCase();
    console.log(city);
    const country = inp.slice(-2, ).toUpperCase();
    console.log(country);
    try{
        const [lat, lon] = await getCoords(city, country);
        const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${api_key}&units=metric`;
        const response = await fetch(url);
        const data = await response.json();
        // console.log(data);
        const ts = data.dt;
        let d = new Date(ts * 1000).toString();
        let hour = d.slice(16, 18);
            switch (data.weather[0].main) {
            case "Clear": 
                        if (hour > 17) image.src = `images/half-moon.png`;
                        else image.src = `images/sun.png`;
                        break;
            case "Rain": image.src = `images/heavy-rain.png`;break;
            case "Clouds": image.src = `images/cloud.png`;break;
            case "Haze" : image.src = `images/smog.png`;break;
            case "Mist": image.src = `images/mist.png`; break;
            }
        
        tem.innerHTML = `Its Currently ${data.weather[0].main}<br>Current Temperature is ${data.main.temp} C`;
    }
    catch(error) {
        image.src = `images/problem.png`;
        tem.innerHTML = `${String(error)}`;
    }
}

async function getCoords(city, country) {
    const geo_url = `http://api.openweathermap.org/geo/1.0/direct?q=${city},${country}&limit=1&appid=${api_key}`
    try{
        const response = await fetch(geo_url);
        const data = await response.json();
        if (!data.length) throw new Error("Location not found"); 
        return [data[0].lat, data[0].lon];
    }
    catch (error) {
        console.log(String(error));
        throw error;
    }
}