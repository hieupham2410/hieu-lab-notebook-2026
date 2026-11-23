const pokemonColors = {
  normal: "#A8A77A",
  fire: "#EE8130",
  water: "#6390F0",
  electric: "#F7D02C",
  grass: "#7AC74C",
  ice: "#96D9D6",
  fighting: "#C22E28",
  poison: "#ea7ce8",
  ground: "#E2BF65",
  flying: "#A98FF3",
  psychic: "#F95587",
  bug: "#A6B91A",
  rock: "#B6A136",
  ghost: "#735797",
  dragon: "#6F35FC",
  dark: "#705746",
  steel: "#B7B7CE",
  fairy: "#D685AD",
};

// Add your code here

const pokeList = document.querySelector(".poke-list");
const loading = document.querySelector(".loading-container");
const searchInput = document.querySelector("#pokemon-search");

let allPokemons = [];

const createNewElement = function (data) {
  const card = document.createElement("div");
  const h2 = document.createElement("h2");
  const img = document.createElement("img");
  const typesDiv = document.createElement("div");

  const { name: pokemonName, types } = data;

  const pokemonImage = data.sprites.other["official-artwork"].front_default;

  card.classList.add("pokemonCard");

  h2.textContent = pokemonName;

  img.src = pokemonImage;
  img.alt = pokemonName;
  img.width = 240;
  img.height = 240;

  const pokemonTypesArray = types.map((item) => item.type.name);

  pokemonTypesArray.forEach((type) => {
    const span = document.createElement("span");

    span.textContent = type;
    span.classList.add("pokemonType");
    span.style.backgroundColor = pokemonColors[type];

    typesDiv.append(span);
  });

  card.append(h2, img, typesDiv);

  return card;
};

const displayPokemons = function (pokemons) {
  pokeList.innerHTML = "";

  if (pokemons.length === 0) {
    const message = document.createElement("p");
    message.textContent = "No Pokémon found.";
    message.classList.add("no-results");

    pokeList.append(message);
    return;
  }

  pokemons.forEach((pokemon) => {
    const newElement = createNewElement(pokemon);
    pokeList.append(newElement);
  });
};

const fetchData = async function () {
  const url = "https://pokeapi.co/api/v2/pokemon?limit=25";

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const data = await response.json();

    const pokemonList = data.results;

    const pokemonPromises = pokemonList.map((pokemon) =>
      fetch(pokemon.url).then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`);
        }

        return response.json();
      }),
    );

    const pokemonData = await Promise.all(pokemonPromises);

    allPokemons = pokemonData;

    displayPokemons(allPokemons);
  } catch (error) {
    console.error("Error fetching data from PokeAPI:", error);

    const errorElement = document.createElement("p");
    errorElement.textContent = "Error fetching data from PokeAPI.";
    errorElement.classList.add("error-message");

    pokeList.append(errorElement);
  } finally {
    loading.style.display = "none";
  }
};

fetchData();

searchInput.addEventListener("input", function () {
  const searchText = searchInput.value.toLowerCase().trim();

  const filteredPokemons = allPokemons.filter((pokemon) => {
    return pokemon.name.toLowerCase().includes(searchText);
  });

  displayPokemons(filteredPokemons);
});
