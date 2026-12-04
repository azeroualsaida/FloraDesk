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

async function getCityFromApi() {

    try{

        const response = await fetch(GEOCODING_API + "name=Rabat&countryCode=MA");
        console.log(response)
    
        if (!response.ok) {
            throw new error("htttp error")
        }
        const json = await response.json();
        city = json
        console.log(city)



    }catch(error){

        console.error("error",error);
    }
}
getCityFromApi()


















