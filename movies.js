// FILTROVÁNÍ FILMŮ DLE HODNOTY V ROLETCE

const selectMovie = document.getElementById("movies-select");
const moviesResult = document.querySelector(".movies-result");

/**
 * Přidání posluchače události "change" na roletku
 * Vytvoření url adresy dle vybrané hodnoty
 * Spuštění načtení filmů
 */
selectMovie.addEventListener("change", (e) => {
  const selectedValue = e.target.value;
  const apiURL = `https://api.tvmaze.com/search/shows?q=${selectedValue}`;
  getAllMovies(apiURL);
});

/**
 * Načtení dat o filmech z API
 */
const getAllMovies = async (apiURL) => {
  try {
    const response = await fetch(apiURL);
    const data = await response.json();
    renderMovies(data);
  } catch (error) {
    console.error("Nastala chyba při načítání dat:", error);
  }
};

/**
 * Vytvoření karty filmu s obrázkem
 */
const createMovieCard = (image) => {
  const div = document.createElement("div");
  div.classList.add("movie-box");

  const img = document.createElement("img");
  img.src = image.medium;
  div.append(img);

  return div;
};

/**
 * Zobrazení vyfiltrovaných filmů na stránce
 */
const renderMovies = (movies) => {
  moviesResult.textContent = "";

  movies.forEach((movie) => {
    if (movie.show.image) {
      const movieCard = createMovieCard(movie.show.image);
      moviesResult.append(movieCard);
    }
  });
};
