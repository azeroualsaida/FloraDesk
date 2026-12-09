let plantsData = [];

async function loadPlants() {
    try {

        const response = await fetch("data/plants.json");

        if (!response.ok) {
            throw new Error('http error');
        }

        const json = await response.json();
        // plantsData= await response.json();

        // console.log( json) 
        plantsData = json.plants

        dispalyDashbord()
        displayTableau()
        // ReferencesTotales.textContent=`${plantsData.length}`
        // affichage(plantsData);
        // console.log(plantsData)
        renderInventory(plantsData)

    }
    catch (error) {
        console.error("error", error);

         plantsContainer.innerHTML = `
         
            <div class="col-span-full flex flex-col items-center justify-center rounded-2xl p-12 text-center bg-[#F8F7F1]">
                <i class="fa-solid fa-triangle-exclamation text-4xl text-[#C87962]"></i>
                <h2 class="text-xl font-semibold mt-4">Erreur de chargement</h2>
                <p class="text-gray-500 mt-2">
                    Impossible de charger les données. Veuillez réessayer.
                </p>
            </div>
        `;
    };
}
loadPlants()

//fetch de la ville
// const GEOCODING_API = "https://geocoding-api.open-meteo.com/v1/search?"

async function getCoordination() {

    try{

         const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${inputRehcercheWeather.value}`)
        // console.log(response)
    
        if (!response.ok) {
            throw new error("htttp error")
        }
        const json = await response.json();
        console.log(json.results);
        if(json.results){
            const { latitude, longitude } =json.results[0]
            console.log(longitude, latitude )
            return { latitude ,longitude}
        }
        console.log(city)

    }catch(error){

        console.error("error",error);

         weatherAffichageContainer.innerHTML = `
            <div class="col-span-full flex flex-col items-center justify-center rounded-2xl p-12 text-center bg-[#F8F7F1]">
                <i class="fa-solid fa-triangle-exclamation text-4xl text-[#C87962]"></i>
                <h2 class="text-xl font-semibold mt-4">Erreur de chargement</h2>
                <p class="text-gray-500 mt-2">
                    Impossible de charger les données. Veuillez réessayer.
                </p>
            </div>
        `;
    }
}

const WEATHER_API ="https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&hourly=temperature_2m"

async function getLongitudeLatitude({ latitude , longitude }){

    console.log(latitude ,longitude)

    // const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&hourly=temperature_2m`);
    const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&hourly=temperature_2m&current=temperature_2m,precipitation,weather_code,wind_speed_10m`);

    if(!response.ok){
        throw new Error("http error");
    }
    const data = await response.json()
    console.log(data)
    return data ;
}
















