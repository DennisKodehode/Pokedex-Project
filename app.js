// Normal ticks
const renderTicks = (rulerEl, maxM = 2, step = 0.50) => {
  for (let i = 0; i <= maxM; i += step){
   const tickLabel = document.createElement("div");
   tickLabel.classList.add("tick_label");
   tickLabel.style.bottom = `${(i * 300) - 7.665}px`;
   tickLabel.style.right = `5px`;
   tickLabel.innerHTML = `
    <div class="tick"></div>
    <h3 class="label">${i.toFixed(2)} m</h3>`;
    rulerEl.append(tickLabel)
  }
}
renderTicks(document.querySelector('.ruler_main'));

//special tick helper function
const ensureSpecialTick = () => {
  let el = document.querySelector(".special_tick_container_pokemon");
  //only create if el does not exist yet
  if (!el) {
    el = document.createElement("div");
    el.className = "special_tick_container_pokemon";
    el.innerHTML = `<h3></h3><div class="special_tick_pokemon"></div>`;
    document.querySelector(".ruler_main").append(el);
  }
  return el;
};

//creates pokemon component and renders it
const renderPokemon = (name) => {

  const pokemons = [
  { name: 'Charizard', height_m: 1.7, img: 'Charizard.svg' },
  { name: 'Charmander', height_m: 0.6, img: 'Charmander.svg' }
  ];

  //clear container before rendering
  const pokemonContainer = document.querySelector(".pokemon_container");
  pokemonContainer.innerHTML = "";
  
  //empty object to hold found pokemon data
  let pokemonData = {}

  //loops through pokemons array, finds the pokemon by passed name
  for (let i = 0; i < pokemons.length; i++) {
    if(name === pokemons[i].name) {
      pokemonData = pokemons[i];
      break;
    }
  }

  //creates image element
  let pokemon = document.createElement("img")
  //adds pokemon class to apply animation in css
  pokemon.classList.add("pokemon")
  //sets image source
  pokemon.src = `Images/${pokemonData.img}`
  //height calculation
  let pokemonFullSize = pokemonData.height_m * 300
  let pokemonSmallSize = pokemonFullSize / 2
  pokemon.style.height = `${pokemonSmallSize}px`

  //appends element to parent container
  pokemonContainer.append(pokemon)

  // update Special needs tick  
  const tickContainer = ensureSpecialTick();
   tickContainer.style.bottom = `${(pokemonFullSize) - 10.665}px`;
   tickContainer.querySelector("h3").textContent = `${pokemonData.height_m} m`;
}

//charmander button on click action
const charmanderButton = document.getElementById("Charmander");
//add event listener to listen to click event
charmanderButton.addEventListener("click", function() {
  //if button clicked call render function for Charmander
  renderPokemon("Charmander");
});

//charizard button on click action
const charizardButton = document.getElementById("Charizard");
//add event listener to listen to click event
charizardButton.addEventListener("click", function() {
  //if button clicked call render function for Charizard
  renderPokemon("Charizard");
});







