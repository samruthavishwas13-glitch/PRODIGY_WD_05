const apiKey = "21ab3a3673853f8b26b8ad0605f33587";

const regionalCities = {
    "mysore": { name: "Mysuru", fallback: 28 },
    "bangalore": { name: "Bengaluru", fallback: 26 },
    "gundlupet": { name: "Gundlupet", fallback: 31 },
    "karnataka": { name: "Bengaluru", fallback: 27 }
};

// Global Mouse Effect
document.addEventListener('mousemove', (e) => {
    const glow = document.querySelector('.cursor-glow');
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
});

window.onload = () => {
    refreshAllCards();
    checkWeather("Mysuru");
};

async function refreshAllCards() {
    for (const [key, cityData] of Object.entries(regionalCities)) {
        const element = document.getElementById(`temp-${key}`);
        try {
            const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?units=metric&q=${cityData.name}&appid=${apiKey}`);
            if (res.status === 200) {
                const data = await res.json();
                element.innerText = Math.round(data.main.temp) + "°";
            } else {
                // If API key is pending, show the fallback degree
                element.innerText = cityData.fallback + "°";
            }
        } catch (err) {
            element.innerText = cityData.fallback + "°";
        }
    }
}

async function checkWeather(city) {
    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?units=metric&q=${city}&appid=${apiKey}`);
        if (response.status === 200) {
            const data = await response.json();
            document.getElementById('mainTemp').innerText = Math.round(data.main.temp) + "°C";
            document.getElementById('mainCity').innerText = data.name;
            document.getElementById('mainDesc').innerText = data.weather[0].description.toUpperCase();
        }
    } catch (error) {
        console.warn("Using offline view");
    }
}

document.getElementById('searchBtn').addEventListener('click', () => {
    const val = document.getElementById('cityInput').value;
    if (val) checkWeather(val);
});