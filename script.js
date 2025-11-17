const JSON_URL = "https://api.jsonbin.io/v3/b/691ab90a43b1c97be9b268fa";

class Plant {
  constructor(name, category) {
    this.name = name;
    this.category = category;
  }

  static createPlantList(plants) {
    const edibleList = document.getElementById("edible-list");
    const inedibleList = document.getElementById("inedible-list");
    const poisonousList = document.getElementById("poisonous-list");

    edibleList.innerHTML = "";
    inedibleList.innerHTML = "";
    poisonousList.innerHTML = "";

    plants.forEach((plant) => {
      const li = document.createElement("li");
      li.textContent = plant.name;

      switch (plant.category) {
        case "їстівні":
          edibleList.appendChild(li);
          break;
        case "неїстівні":
          inedibleList.appendChild(li);
          break;
        case "ядовиті":
          poisonousList.appendChild(li);
          break;
      }
    });
  }
}

async function fetchPlants() {
  const response = await fetch(JSON_URL);

  const data = await response.json();
  const plants = data.record.plants;

  Plant.createPlantList(plants);
}

fetchPlants();
