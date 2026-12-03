let plantsData = [];

 async function loadPlants(){
    try{

        const response = await fetch("data/plants.json");
    
        if(!response.ok){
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
    catch(error){
        console.error("error",error);
    }
}

loadPlants()

// function affichage(plantes){
//     plantes.forEach(element => {
//         console.log(element);
        
//     });
// }














