let plantsData = [];

async function loadPlants() {
    try {

        const response = await fetch("data/plants.json");

        if (!response.ok) {
            throw new error('http error ');
        }

        const json = await response.json();
        // plantsData= await response.json();

        // console.log( json) 
        plantsData = json.plants

        dispalyDashbord()
        // ReferencesTotales.textContent=`${plantsData.length}`
        // affichage(plantsData);
        // console.log(plantsData)
        renderInventory(plantsData)

    }
    catch (error) {
        console.error("error", error);
    }
}
loadPlants()

//fetch de la ville
const GEOCODING_API = "https://geocoding-api.open-meteo.com/v1/search?"

async function getCoordination() {

    try{

        const response = await fetch(`${GEOCODING_API}name=${inputRehcercheWeather.value}&countryCode=MA`);
        console.log(response)
    
        if (!response.ok) {
            throw new Error("htttp error")
        }
        const json = await response.json();
        console.log(json)
        if(json.results){
            const { longitude, latitude } = json.results[0]
        
            console.log(longitude, latitude )
            return { longitude, latitude }
        }
        console.log(city)

    }catch(error){

        console.error("error",error);
    }
}

// const WEATHER_API ="https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&hourly=temperature_2m"

async function getLongitudeLatitude({ longitude, latitude }){

    console.log(longitude, latitude)

    const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&hourly=temperature_2m&current=temperature_2m,precipitation,weather_code,wind_speed_10m`);

    if(!response.ok){
        throw new Error("http error");
    }
    const data = await response.json()
    console.log(data)
    return data ;
}

// getCoordination().then((coordinates) => {
//     getLongitudeLatitude(coordinates);
// });


getCoordination().then((coordinates) => {
    return getLongitudeLatitude(coordinates);
}).then((data) => {
    displayWeather(data, "Rabat");
});















