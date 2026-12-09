
// const plantsData=[];


function getPlantesLs (){
    plantsData = JSON.parse(localStorage.getItem("plantsData")) 
}

function setPlantsLs (){
    localStorage.setItem('plantsData',JSON.stringify(plantsData));
    // console.log( localStorage.setItem('plantsData',JSON.stringify(plantsData)))
}


