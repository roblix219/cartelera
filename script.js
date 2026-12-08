let movies = [
    "Sherk",
    "Toy Story",
    "Interstellar",
    "Coco",
    "Avatar"
];
console.log(movies[0]);
console.log(movies[1]);
console.log(movies.length);

let movieImages = [
    "imagenes/sherkBan.jpg",
    "imagenes/toystoryBan.jpg",
    "imagenes/interstellarBan.jpg",
    "imagenes/coco3.webp",
    "imagenes/avatarBan.jpg"
];

for (let i = 0; i < movies.length; i++) {

    console.log("pelicula: " + (i + 1) + " : " + movies[i]);
}

const movieList = document.getElementById("movieList");
const movieCount = document.getElementById("movieCount");

function displayMovies() {

    movieList.innerHTML = "";
    let contador = 0;

    if (movies.length === 0) {
        movieList.innerHTML = `
        <div class="empty-message" >
             <h2> 🎬 Tu coleccion esta vacia </h2>
             <p> Empieza a poner tus peliculas favoritas</p>
        </div>  ` ;
    } else {

        for (let i = 0; i < movies.length; i++) {
            const card = document.createElement("div");

            card.className = "movie-card";

            const img = document.createElement("img");
            img.src = movieImages[i];

            img.alt = movies[i];

            const title = document.createElement("h3");

            title.textContent = movies[i];

            card.appendChild(img);
            card.appendChild(title);
            movieList.appendChild(card);

            contador++;
            console.log("Total de peliculas: " + contador);



        }
    }
    movieCount.textContent = "PELICULAS: " + movies.length;
}
displayMovies();



const btnAdd = document.getElementById("btnAdd");
btnAdd.addEventListener("click", function () {
    const newMovie = prompt("Ingrese nueva pelicula: ");
    if (newMovie !== null && newMovie.trim() !== "") {
        const newImage = prompt("Ingresa la ruta de la imagen de la pelicula");

        if (newImage !== null && newImage.trim() !== "") {
            movies.push(newMovie.trim());

            movieImages.push(newImage.trim());

            displayMovies();
        }
    }


});

const btnRemove = document.getElementById("btnRemove");
btnRemove.addEventListener("click", function () {
    if (movies.length > 0) {
        movies.pop();
        movieImages.pop();
        displayMovies();
        if (movies.length == 0) {
            movieCount.textContent = "PELICULA: 0";
        }
    }
});

