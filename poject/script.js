const addMovieModal = document.getElementById("add-modal");
const startMOvieButton = document.querySelector("header button");
const backdrop = document.getElementById("backdrop");
const cancelAddMovieButton = addMovieModal.querySelector(".btn--passive");

const comformAddMovieButton = cancelAddMovieButton.nextElementSibling;

const userInputs = addMovieModal.querySelectorAll("input");

const entryText = document.getElementById("entry-text");

const movies = [];
const deletemoviehandler = (movieId) => {
  let movieIndex = 0;
  for (const movie of movies) {
    if (movie.id === movieId) {
      break;
    }
    movieIndex++;
  }
  movies.splice(movieIndex, 1);
  const ul = document.getElementById("movie-list");
  ul.children[movieIndex].remove();
};

const uiUpdate = () => {
  if (movies.length === 0) {
    entryText.style.display = "block";
  } else {
    entryText.style.display = "none";
  }
};
const addmovies = (id, tittle, imageurl, rating) => {
  const li = document.createElement("li");
  li.className = "movie-element";
  li.innerHTML = `
  <div class='movie-element__image'>
  <img src="${imageurl}" alt="${tittle}">
</div>
<div class='movie-element__info'>
  <h2>${tittle}</h2>
  <p>${rating}/5 Stars</p>
</div>
  
  `;
  li.addEventListener("click", deletemoviehandler.bind(null, id));
  const ul = document.getElementById("movie-list");

  ul.append(li);
};

const toggleMoveModel = () => {
  addMovieModal.classList.toggle("visible");
  toggleBackdrp();
};
const cleamoviesInput = () => {
  for (const userInpu of userInputs) {
    userInpu.value = "";
  }
};

const toggleBackdrp = () => {
  backdrop.classList.toggle("visible");
};
const cancelAddMovie = () => {
  toggleMoveModel();
  cleamoviesInput();
};
const addMovieHandler = () => {
  const titleValue = userInputs[0].value;
  const imageUrlValue = userInputs[1].value;
  const ratingValue = userInputs[2].value;

  if (
    titleValue.trim() === "" ||
    imageUrlValue.trim() === "" ||
    ratingValue.trim() === "" ||
    +ratingValue < 1 ||
    +ratingValue > 5
  ) {
    alert("Please enter valid values (rating between 1 and 5).");
    return;
  }
  const newMovie = {
    id: Math.random.toString(),
    tittle: titleValue,
    image: imageUrlValue,
    rating: ratingValue,
  };
  movies.push(newMovie);
  console.log(movies);
  toggleMoveModel();
  cleamoviesInput();
  addmovies(newMovie.id, newMovie.tittle, newMovie.image, newMovie.rating);
  uiUpdate();
};

startMOvieButton.addEventListener("click", toggleMoveModel);
backdrop.addEventListener("click", toggleMoveModel);
cancelAddMovieButton.addEventListener("click", cancelAddMovie);
comformAddMovieButton.addEventListener("click", addMovieHandler);
