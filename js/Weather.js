const btnRechercherWeather = document.getElementById("btn-rechercher-Weather");
const inputRehcercheWeather = document.getElementById("input-rehcerche-weather");
const weatherAffichageContainer = document.getElementById("weather-affichage-Container");


//  data.current.temperature_2m
// data.current.wind_speed_10m
// data.current.precipitation
// data.current.weather_code 



btnRechercherWeather.addEventListener("click", () => {

    // getCoordination(inputRehcercheWeather.value)
    // console.log(inputRehcercheWeather.value);
    // displayWeather();
      getCoordination(inputRehcercheWeather.value).then((coordinates) => {

        return getLongitudeLatitude(coordinates);

    }).then((data) => {

        displayWeather(data, inputRehcercheWeather.value);

    });
    
});


function displayWeather(data, city) {


    weatherAffichageContainer.querySelector(".weather-result")?.remove();

    
    const divContainer = document.createElement("div");

    divContainer.className = " weather-result absolute inset-0 flex flex-row   justify-between  items-center pl-10 mr-10 ml-4";
    const cityNameContainer = document.createElement("div");
    cityNameContainer.className = "flex flex-col gap-1 justify-star";

    divContainer.appendChild(cityNameContainer);

    const span1 = document.createElement("span");
    span1.className = "text-sm font-[#BECBB9]  text-white/75";
    span1.textContent = "météo en temps réel";

    const cityName = document.createElement("div");
    cityName.textContent = city;
    cityName.className = "text-sm ";

    const span2 = document.createElement("span");
    span2.className = "text-6xl font-bold";
    span2.textContent = data.current.temperature_2m;


    const p1 = document.createElement("p");
    p1.textContent = "Partiellement nuageux";
    p1.className = "text-sm text-white/75"
    cityNameContainer.append(span1, cityName, span2, p1);

    const divBlur = document.createElement("div");
    divBlur.className = "flex flex justify-center gap-10";
    const divBlur1 = document.createElement("div");
    divBlur1.className = "flex flex-col justify-center gap-2 w-[255px] min-h-[140px] bg-white-1xl backdrop-blur-[8px] border border-white/10 rounded-2xl p-8 text-white"

    divBlur.appendChild(divBlur1);

    const iconblur1 = document.createElement("i");
    iconblur1.className = "fa-solid fa-wind text-xl";

    const small1 = document.createElement("small");
    small1.className = "text-white/70";
    small1.textContent =" Vitesse du vent";

    const strong1 = document.createElement("strong");
    strong1.className = "text-xl";
    strong1.textContent = data.current.wind_speed_10m + " km/h";
    divBlur1.append(iconblur1, small1, strong1);

    const divBlur2 = document.createElement("div");
    divBlur2.className = "flex flex-col justify-center  gap-2 w-[255px] min-h-[140px] bg-white-1xl backdrop-blur-[8px] border border-white/10 rounded-2xl p-8 text-white "

    divBlur.appendChild(divBlur2);

    const iconblur2 = document.createElement("i");
    iconblur2.className = "fa-solid fa-droplet text-xl";


    const small2 = document.createElement("small");
    small2.className = "text-white/70";
    small2.textContent = "Précipitations";

    const strong2 = document.createElement("strong");
    strong2.className = "text-xl";
    strong2.textContent = data.current.precipitation + " mm";

    divBlur2.append(iconblur2, small2, strong2);

    divContainer.appendChild(divBlur);

    weatherAffichageContainer.appendChild(divContainer)
    
}





