document.getElementById("searchBtn").addEventListener("click", () => {
  const pokemonName = document.getElementById("pokemonInput").value.toLowerCase();
  fetchPokemon(pokemonName);
});

function fetchPokemon(name) {
  fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)
    .then(response => {
      if (!response.ok) {
        throw new Error(`Error en la respuesta: ${response.status}`);
      }
      return response.json();
    })
    .then(data => {
      document.getElementById("pokemonData").innerHTML = `
        <h2>${data.name.toUpperCase()}</h2>
        <img src="${data.sprites.front_default}" alt="${data.name}">
        <p><strong>Peso:</strong> ${data.weight}</p>
        <p><strong>Altura:</strong> ${data.height}</p>
        <p><strong>Tipo:</strong> ${data.types.map(t => t.type.name).join(", ")}</p>
      `;
    })
    .catch(error => {
      console.error("Hubo un problema con la solicitud:", error.message);
      document.getElementById("pokemonData").innerHTML = `
        <p style="color:red;">Error: No se encontró el Pokémon.</p>
      `;
    });
}