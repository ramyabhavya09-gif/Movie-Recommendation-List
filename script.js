
let movies = JSON.parse(localStorage.getItem("movies")) || [];

function saveMovies() {
    localStorage.setItem("movies", JSON.stringify(movies));
}

function addMovie() {
    const name = document.getElementById("movieName").value.trim();
    const genre = document.getElementById("genre").value;
    const rating = Number(document.getElementById("rating").value);
    const recommendation = document.getElementById("recommendation").value.trim();

    if (!name || !genre || !rating || rating < 1 || rating > 10) {
        alert("Please enter a movie name, genre and rating between 1 and 10.");
        return;
    }

    movies.push({
        id: Date.now(),
        name,
        genre,
        rating,
        recommendation
    });

    saveMovies();
    displayMovies();

    document.getElementById("movieName").value = "";
    document.getElementById("genre").value = "";
    document.getElementById("rating").value = "";
    document.getElementById("recommendation").value = "";
}

function displayMovies() {
    const list = document.getElementById("movieList");
    const search = document.getElementById("search").value.toLowerCase();
    const filter = document.getElementById("filter").value;

    list.innerHTML = "";

    const filteredMovies = movies.filter(movie =>
        movie.name.toLowerCase().includes(search) &&
        (filter === "" || movie.genre === filter)
    );

    if (filteredMovies.length === 0) {
        list.textContent = "No movies found. Add your favourite movie!";
        return;
    }

    filteredMovies.forEach(movie => {
        const card = document.createElement("div");
        card.className = "movie-card";

        const title = document.createElement("h3");
        title.textContent = "🎥 " + movie.name;

        const genre = document.createElement("p");
        genre.textContent = "Genre: " + movie.genre;

        const rating = document.createElement("p");
        rating.textContent = "Rating: ⭐ " + movie.rating + "/10";

        const recommendation = document.createElement("p");
        recommendation.textContent =
            "Recommendation: " + (movie.recommendation || "No description added.");

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";
        deleteButton.onclick = () => deleteMovie(movie.id);

        card.append(title, genre, rating, recommendation, deleteButton);
        list.appendChild(card);
    });
}

function deleteMovie(id) {
    movies = movies.filter(movie => movie.id !== id);
    saveMovies();
    displayMovies();
}

displayMovies();
