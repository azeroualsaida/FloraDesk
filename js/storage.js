
// const plantsData=[];


function getPlantesLs (){
    plantsData = JSON.parse(localStorage.getItem("plantsData")) 
}

function setPlantsLs (){
    localStorage.setItem('plantsData',JSON.stringify(plantsData))
}

