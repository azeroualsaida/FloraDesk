const Dashboard = document.getElementById("Dashboard");
const Inventory = document.getElementById("Inventory");
const Weather = document.getElementById("Weather")

// const btnDashboard = document.getElementById("btn-Dashboard");
// const btnInventory = document.getElementById("btn-Inventory");
// const btnWeather = document.getElementById("btn-Weather");
const navButton = document.querySelectorAll(".nav-btn"); 

// dashbord
const ReferencesTotales = document.getElementById("Références-totales");
const QuantiteEnStock = document.getElementById("Quantité-en-stock");
const ValeurDeInventaire = document.getElementById("Valeur-de-l'inventaire");
const StockCritique = document.getElementById("Stock-critique");

//Headers
const SectionDashbord = document.getElementById("section-inventory");
const SectionInventory = document.getElementById("section-inventory");
const SectionWeather = document.getElementById("section-weather");


//partie displayPlants
const plantsContainer = document.getElementById("plants-Container");
const searchInput = document.getElementById("search-input");
const plantsFilter = document.getElementById("plants-filter-category");
const filterByAll = document.getElementById("filter-by-all");

const btnAjoute = document.getElementById("btn-ajoute");
// const myDialog = document.getElementById("my-dialog");
const btnFermer = document.getElementById("btnFermer");
const btnAnnuler = document.getElementById("btn-Annuler");
const formPlante = document.getElementById("formPlante");
const dialog = document.getElementById("dialog1");
const submitModifier = document.getElementById("submit-Modifier");
const restButton = document.getElementById("rest-button");


// CRUD
const inputName = document.getElementById("input-Name");
const inputNameScientifique = document.getElementById("input-Name-scientifique");
const inputNameCategorie = document.getElementById("input-Name-Catégorie");
const selectNameExposition = document.getElementById("select-Name-Exposition");
const inputQuantityEnStock = document.getElementById("input-Quantity-En-Stock");
const inputPrixUnitaire = document.getElementById("input-Prix-Unitaire");
const selectNameWatering = document.getElementById("select-Name-watering");
const inputURLImage = document.getElementById("input-URL-Image");
const btnsubmit = document.getElementById("submit");
// const btnsubmit = document.querySelector(".submit");


const inputId = document.getElementById("input-Id")
let currentId = 0;

 navButton.forEach((btn)=>{
    btn.addEventListener("click",()=>{

        const target = btn.dataset.target;

        Dashboard.classList.toggle("hidden" , target !== "Dashboard");
        Inventory.classList.toggle("hidden" , target !=="Inventory");
        Weather.classList.toggle("hidden" , target !=="Weather");

        SectionDashbord.classList.toggle("hidden" , target !=="Weather");
        SectionInventory.classList.toggle("hidden" , target !=="Weather");
        SectionWeather.classList.toggle("hidden" , target !=="Weather");
    });

 })


// formulaire 

btnAjoute.addEventListener("click", () => {
    // console.log(btnAjoute.id)
    dialog.showModal();
});
btnFermer.addEventListener("click", () => {
    dialog.close();
});


formPlante.addEventListener("submit", function (event) {
    event.preventDefault();

    ajouterPlant(formPlante.value);
    dialog.close();
    // alert("Plante ajoutée !");
    swal.fire("")
    formPlante.reset();
});

async function dispalyDashbord() {
    ReferencesTotales.textContent = `${plantsData.length}`
    let stock = plantsData.reduce((a, b) => a + Number(b.quantity), 0)

    QuantiteEnStock.textContent = `${stock}`

    let price = plantsData.map(plant => plant.price * plant.quantity)
    let totalPrice = price.reduce((a, b) => a + b, 0)
    ValeurDeInventaire.textContent = `${totalPrice.toFixed(2)} Dh`

    let stockCri = plantsData.filter((item) => item.quantity <= 5)

    // plantsData.forEach((item)=>{
    //     if(item.quantity <=5){
    //         stockCri++
    //     }
    // });
    // console.log(stockCri);

    StockCritique.textContent = `${stockCri.length}`

}

function renderInventory(plantsData) {

    // if (plantsData.length === 0) {

    //     plantsContainer.innerHTML = `


    //     `
    // }

    plantsContainer.innerHTML = "";
    let Template = "";
    plantsData.forEach((plant) => {


        Template += `


        <article id="article-${plant.id}" class="bg-white rounded-2xl border border-[#E5E2D9]
                            overflow-hidden">
                        <div class="relative h-52 bg-[#E7EADF]">
                            <img src=${plant.image}
                                class="w-full h-full object-cover" alt=${plant.name}>

                            <span class="absolute top-3 left-3 bg-[#F8EAE4] text-[#A65D43]
                                px-3 py-1 rounded-full text-xs">
                                ${plant.quantity <= 5
                ? "● Stock critique"
                : "● Stock disponible"}
                            </span>
                            <button  data-id="${plant.id}" class="delet-btn absolute top-3 right-3 "><i data-id="${plant.id}" class="delet-btn w-15 fa-solid fa-trash-can" style="color: rgb(233, 123, 96);"></i></button>
                        </div>

                        <div class="p-5">
                            <span class="bg-[#EDF3EC] text-[#55765F] text-xs px-2 py-1 rounded">
                                ${plant.category}
                            </span>

                            <h2 class="text-lg font-semibold text-[#29372F] mt-3">
                                ${plant.name}

                            </h2>
                            <p class="text-xs text-[#899087]">${plant.scientificName}</p>

                            <div class="grid grid-cols-2 border-y border-[#EAEAE5] py-4 mt-4">
                                <div>
                                    <p class="text-xs text-[#899087]">En stock</p>
                                    <p class="text-lg font-medium text-[#A65D43]">
                                        ${plant.quantity} <span class="text-xs">unités</span>
                                    </p>
                                </div>

                                <div class="border-l pl-4">
                                    <p class="text-xs text-[#899087]">Prix unitaire</p>
                                    <p class="text-lg font-medium">${plant.price}<span class="text-xs">DH</span></p>
                                </div>
                            </div>

                            <button data-id="${plant.id}" class=" btn-Modifier w-full mt-4 text-sm text-[#59645D]
                                hover:text-[#294638]">
                                <i class="fa-solid fa-pen mr-2"></i>
                                Modifier la plante
                            </button>
                        </div>
                    </article>
        `

    });
    plantsContainer.innerHTML = Template;
}
renderInventory(plantsData)



searchInput.addEventListener("input", () => {
    searchInputplante(searchInput.value)
    // searchInput.value=""    
});


function searchInputplante(search) {

    let stock = plantsData.filter((element) => {
        return element.name.toLowerCase().includes(search.toLowerCase())
    }
    );
    // let stock=[]
    // plantsData.forEach((plant)=>{
    //     if(plant.name==search){
    //         stock.push(plant)
    //     }
    // })
    console.log(stock);
    renderInventory(stock)

}

function displayCategories() {

    const option0 = document.createElement("option")
    option0.value = ""
    option0.textContent = "Choisir une catégorie"
    plantsFilter.appendChild(option0);

    const option1 = document.createElement("option")
    option1.value = "Aromatique";
    option1.textContent = "Aromatique"
    plantsFilter.appendChild(option1);

    const option2 = document.createElement("option")
    option2.value = "Plante d'intérieur";
    option2.textContent = "Plante d'intérieur"
    plantsFilter.appendChild(option2);

    const option3 = document.createElement("option")
    option3.value = "Arbre fruitier"
    option3.textContent = "Arbre fruitier"
    plantsFilter.appendChild(option3);

    const option4 = document.createElement("option")
    option4.value = "Succulente"
    option4.textContent = "Succulente"
    plantsFilter.appendChild(option4);

    const option5 = document.createElement("option")
    option5.value = "Plante ornementale";
    option5.textContent = "Plante ornementale"
    plantsFilter.appendChild(option5);
}

plantsFilter.addEventListener("change", () => {
    // console.log(plantsFilter.value)
    filtreDeCategorie(plantsFilter.value)
    // displayCategories(plantsFilter.value);

})
displayCategories()

function filtreDeCategorie(value) {

    let stockk = plantsData.filter((element) => {
        return element.category == value

    });
    console.log(stockk);
    //  return stockk
    renderInventory(stockk);
}

function creationDeTri() {

    const option1 = document.createElement("option");
    option1.value = "az";
    option1.textContent = "Nom A-Z";
    filterByAll.appendChild(option1)

    const option2 = document.createElement("option");
    option2.value = "za";
    option2.textContent = "Nom Z-A";
    filterByAll.appendChild(option2)

    const option3 = document.createElement("option");
    option3.value = "Prixcroissant";
    option3.textContent = "Prix croissant";
    filterByAll.appendChild(option3)

    const option4 = document.createElement("option");
    option4.value = "Prixdécroissant";
    option4.textContent = "Prix décroissant";
    filterByAll.appendChild(option4)
}
creationDeTri()

filterByAll.addEventListener("change", () => {

    console.log(filterByAll.value);
    riDesPlantes(filterByAll.value)
    //  creationDeTri(filterByAll.value)
})

function riDesPlantes(value) {

    let plantArray = [...plantsData];


    if (value == "az") {
        plantArray.sort((a, b) => {
            return a.name.localeCompare(b.name)

        });
    }
    if (value == "za") {
        plantArray.sort((a, b) => {
            return b.name.localeCompare(a.name)
        });
    }
    if (value == "Prixcroissant") {
        plantArray.sort((a, b) => {
            return a.price - b.price
        });
    }
    if (value == "Prixdécroissant") {
        plantArray.sort((a, b) => a.price - b.price)
        plantArray.reverse();
    }



    renderInventory(plantArray)
    console.log(plantArray)

}

restButton.addEventListener("click",()=>{

    searchInput.value ="";
    plantsFilter.value="";
    filterByAll.value="";

    renderInventory(plantsData)

});

// partie CRUD
plantsContainer.addEventListener("click", (event) => {
    // supprimer

    if (event.target.classList.contains("delet-btn")) {
        let id = event.target.dataset.id
        console.log(id);
        DeletPlant(id)
    };
    // modifier
    const btn = event.target.closest(".btn-Modifier");

    if (btn) {
        // console.log(btn.dataset.id);
        currentId = btn.dataset.id
        // console.log(currentId)

        submitModifier.classList.remove("hidden")
        btnsubmit.classList.add("hidden")
        dialog.showModal();
        modifierPlant(currentId)
    };

    // for(let btn of btnModifier){
    //     btn.addEventListener("click",()=>{
    //         console.log(btn.dataset.id)
    //     });

});


function DeletPlant(id) {

    let findIdPlant = plantsData.findIndex((item) => item.id == id)
    console.log(findIdPlant);

    plantsData.splice(findIdPlant, 1)
    console.log(plantsData);

    renderInventory(plantsData)
    dispalyDashbord();
    setPlantsLs();
}

function ajouterPlant() {

    // id : 'plt-'+plantsData.length + 1
    let AjoutPlant = {
        // id : Date.now(),
        name: inputName.value,
        scientificName : inputNameScientifique.value,
        category: inputNameCategorie.value,
        exposition: selectNameExposition.value,
        watering: selectNameWatering.value,
        quantity: inputQuantityEnStock.value,
        price: inputPrixUnitaire.value,
        image: inputURLImage.value 
    };

  if(!AjoutPlant.name || !AjoutPlant.scientificName || !AjoutPlant.category || !AjoutPlant.exposition || !AjoutPlant.watering || !AjoutPlant.quantity || !AjoutPlant.price || !AjoutPlant.image) return swal.fire("3emeeer 3emerr")

    plantsData.push(AjoutPlant)
    renderInventory(plantsData)
    dispalyDashbord()
    // console.log(AjoutPlant)
    setPlantsLs()

}


submitModifier.addEventListener("click",()=>{
// console.log(submitModifier.value);


plantsData.forEach((plant)=>{
    if(plant.id == currentId){

        plant.id = inputId.value
         plant.name = inputName.value
          plant.scientificName = inputNameScientifique.value
         plant.category = inputNameCategorie.value
          plant.exposition = selectNameExposition.value
          plant.watering = selectNameWatering.value
          plant.quantity = inputQuantityEnStock.value
          plant.price = inputPrixUnitaire.value
          plant.image = inputURLImage.value 
    }
});
modifierPlant(currentId)
renderInventory(plantsData);

});

function modifierPlant(id) {

     
    let plant = plantsData.find((item) => item.id == id)
    console.log(plant); 


    inputName.value = plant.name
    inputNameScientifique.value = plant.scientificName
    inputNameCategorie.value = plant.category
    selectNameExposition.value = plant.exposition
    selectNameWatering.value = plant.watering
    inputQuantityEnStock.value = plant.quantity
    inputPrixUnitaire.value = plant.price
    inputURLImage.value = plant.image
    inputId.value = plant.id

    
    // let objetModifier={
    //     id : inputId.value,
    //     name: inputName.value,
    //     scientificName: inputNameScientifique.value,
    //     category: inputNameCategorie.value,
    //     exposition: selectNameExposition.value,
    //     watering: selectNameWatering.value,
    //     quantity: inputQuantityEnStock.value,
    //     price: inputPrixUnitaire.value,
    //     image: inputURLImage.value 
    
    // }
    // console.log((objetModifier));
    

        // UpdateEistPlant(objetModifier)
        // renderInventory(plantsData)
        // dispalyDashbord();
        // setPlantsLs()
}

// function UpdateEistPlant(newobjet){
    
//        let exist = plantsData.find((item)=>item.id==newobjet.id)
      
       
//        if(!exist) return
//         // console.log(exist);
//         Object.assign(exist , newobjet)


       
// }
