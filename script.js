/* =====================================
   MOVIE DATA
===================================== */

const movies = [

    {
        id: 1,
        title: "Neon City",
        genre: "Sci-Fi",
        year: 2026,
        rating: 8.8,
        duration: "2h 14m",
        emoji: "🌃",
        poster: "poster-1",
        description:
            "A brilliant hacker discovers a hidden digital world beneath a futuristic city and must uncover the truth before everything collapses."
    },

    {
        id: 2,
        title: "Ocean Beyond",
        genre: "Adventure",
        year: 2025,
        rating: 8.5,
        duration: "2h 08m",
        emoji: "🌊",
        poster: "poster-2",
        description:
            "A group of explorers travel into unexplored waters searching for a legendary island that appears on no modern map."
    },

    {
        id: 3,
        title: "The Last Mission",
        genre: "Action",
        year: 2026,
        rating: 9.0,
        duration: "2h 20m",
        emoji: "🚀",
        poster: "poster-3",
        description:
            "A retired special agent is forced back into action for one final mission that could determine the future of millions."
    },

    {
        id: 4,
        title: "Parallel",
        genre: "Sci-Fi",
        year: 2024,
        rating: 8.7,
        duration: "1h 58m",
        emoji: "🌀",
        poster: "poster-4",
        description:
            "A scientist discovers a doorway to parallel universes and meets another version of herself with a dangerous secret."
    },

    {
        id: 5,
        title: "Midnight Story",
        genre: "Drama",
        year: 2025,
        rating: 8.2,
        duration: "2h 02m",
        emoji: "🌙",
        poster: "poster-5",
        description:
            "Two strangers meet during one unforgettable night and discover that their lives are connected in unexpected ways."
    },

    {
        id: 6,
        title: "Green Planet",
        genre: "Animation",
        year: 2025,
        rating: 8.9,
        duration: "1h 42m",
        emoji: "🌍",
        poster: "poster-6",
        description:
            "A young explorer and a mysterious creature begin a journey to save their beautiful planet from destruction."
    },

    {
        id: 7,
        title: "Dream Walker",
        genre: "Adventure",
        year: 2023,
        rating: 8.4,
        duration: "2h 11m",
        emoji: "💭",
        poster: "poster-7",
        description:
            "A young dreamer discovers that she can enter other people's dreams and must use her ability to solve a mysterious disappearance."
    },

    {
        id: 8,
        title: "Skyline",
        genre: "Action",
        year: 2024,
        rating: 8.1,
        duration: "1h 55m",
        emoji: "🏙️",
        poster: "poster-8",
        description:
            "An elite rescue team races across a futuristic city to stop a massive attack before sunrise."
    },

    {
        id: 9,
        title: "The Chase",
        genre: "Action",
        year: 2025,
        rating: 8.6,
        duration: "2h 05m",
        emoji: "🏎️",
        poster: "poster-9",
        description:
            "A legendary driver becomes the target of an international criminal organization after discovering their secret."
    },

    {
        id: 10,
        title: "Laugh Out Loud",
        genre: "Comedy",
        year: 2024,
        rating: 7.9,
        duration: "1h 48m",
        emoji: "😂",
        poster: "poster-10",
        description:
            "An ordinary college student accidentally becomes famous overnight and struggles to survive his hilarious new life."
    },

    {
        id: 11,
        title: "Ocean Friends",
        genre: "Animation",
        year: 2023,
        rating: 8.3,
        duration: "1h 35m",
        emoji: "🐬",
        poster: "poster-11",
        description:
            "A group of underwater friends work together to protect their home from an environmental disaster."
    },

    {
        id: 12,
        title: "Golden Days",
        genre: "Drama",
        year: 2022,
        rating: 8.0,
        duration: "2h 01m",
        emoji: "🌅",
        poster: "poster-12",
        description:
            "A nostalgic story about friendship, dreams and the moments that shape our lives forever."
    }

];


/* =====================================
   DOM ELEMENTS
===================================== */

const movieGrid =
    document.getElementById("movieGrid");

const watchlistGrid =
    document.getElementById("watchlistGrid");

const searchInput =
    document.getElementById("searchInput");

const genreButtons =
    document.querySelectorAll(".genre-btn");

const movieResult =
    document.getElementById("movieResult");

const noResults =
    document.getElementById("noResults");

const watchlistCount =
    document.getElementById("watchlistCount");

const watchlistMessage =
    document.getElementById("watchlistMessage");


/* =====================================
   MODAL ELEMENTS
===================================== */

const movieModal =
    document.getElementById("movieModal");

const closeModal =
    document.getElementById("closeModal");

const modalPoster =
    document.getElementById("modalPoster");

const modalGenre =
    document.getElementById("modalGenre");

const modalTitle =
    document.getElementById("modalTitle");

const modalYear =
    document.getElementById("modalYear");

const modalRating =
    document.getElementById("modalRating");

const modalDuration =
    document.getElementById("modalDuration");

const modalDescription =
    document.getElementById("modalDescription");

const modalWatchlistButton =
    document.getElementById("modalWatchlistButton");


/* =====================================
   VARIABLES
===================================== */

let selectedGenre = "All";

let currentMovieId = null;


/* =====================================
   WATCHLIST
===================================== */

let watchlist =
    JSON.parse(
        localStorage.getItem("movieWatchlist")
    ) || [];


/* =====================================
   DISPLAY MOVIES
===================================== */

function displayMovies(movieList) {

    movieGrid.innerHTML = "";

    if (movieList.length === 0) {

        noResults.style.display = "block";

        movieResult.textContent =
            "No movies found";

        return;
    }

    noResults.style.display = "none";

    movieResult.textContent =
        `Showing ${movieList.length} movie${movieList.length > 1 ? "s" : ""}`;

    movieList.forEach(movie => {

        const card =
            createMovieCard(movie);

        movieGrid.appendChild(card);

    });

}


/* =====================================
   CREATE MOVIE CARD
===================================== */

function createMovieCard(movie) {

    const card =
        document.createElement("article");

    card.className = "movie-card";

    const isSaved =
        watchlist.includes(movie.id);

    card.innerHTML = `

        <div
            class="poster ${movie.poster}"
            data-action="details">

            <span class="poster-emoji">
                ${movie.emoji}
            </span>

        </div>

        <div class="movie-info">

            <h3>${movie.title}</h3>

            <div class="movie-meta">

                <span>
                    ${movie.year}
                </span>

                <span class="rating">
                    ⭐ ${movie.rating}
                </span>

            </div>

            <p class="movie-description">
                ${movie.description}
            </p>

            <button
                class="watchlist-button ${isSaved ? "saved" : ""}"
                data-id="${movie.id}">

                ${isSaved
                    ? "❤️ Added to Watchlist"
                    : "♡ Add to Watchlist"}

            </button>

        </div>
    `;


    /* Open details when card is clicked */

    card.querySelector(".poster")
        .addEventListener("click", () => {

            openMovieModal(movie);

        });


    card.querySelector("h3")
        .addEventListener("click", () => {

            openMovieModal(movie);

        });


    /* Watchlist button */

    card.querySelector(".watchlist-button")
        .addEventListener("click", event => {

            event.stopPropagation();

            toggleWatchlist(movie.id);

        });


    return card;
}


/* =====================================
   SEARCH + FILTER
===================================== */

function filterMovies() {

    const searchTerm =
        searchInput.value
            .toLowerCase()
            .trim();


    const filteredMovies =
        movies.filter(movie => {

            const matchesSearch =
                movie.title
                    .toLowerCase()
                    .includes(searchTerm) ||

                movie.genre
                    .toLowerCase()
                    .includes(searchTerm);


            const matchesGenre =
                selectedGenre === "All" ||
                movie.genre === selectedGenre;


            return matchesSearch && matchesGenre;

        });


    displayMovies(filteredMovies);
}


/* =====================================
   SEARCH EVENT
===================================== */

searchInput.addEventListener(
    "input",
    filterMovies
);


/* =====================================
   GENRE FILTER
===================================== */

genreButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            genreButtons.forEach(btn => {

                btn.classList.remove("active");

            });

            button.classList.add("active");

            selectedGenre =
                button.dataset.genre;

            filterMovies();

        }
    );

});


/* =====================================
   TOGGLE WATCHLIST
===================================== */

function toggleWatchlist(movieId) {

    if (watchlist.includes(movieId)) {

        watchlist =
            watchlist.filter(
                id => id !== movieId
            );

    } else {

        watchlist.push(movieId);

    }


    localStorage.setItem(
        "movieWatchlist",
        JSON.stringify(watchlist)
    );


    updateWatchlistCount();

    filterMovies();

    displayWatchlist();


    /* Update modal button if open */

    if (currentMovieId === movieId) {

        updateModalButton();

    }

}


/* =====================================
   UPDATE WATCHLIST COUNT
===================================== */

function updateWatchlistCount() {

    watchlistCount.textContent =
        watchlist.length;

}


/* =====================================
   DISPLAY WATCHLIST
===================================== */

function displayWatchlist() {

    watchlistGrid.innerHTML = "";


    if (watchlist.length === 0) {

        watchlistMessage.textContent =
            "Save movies you want to watch later.";

        return;

    }


    watchlistMessage.textContent =
        `${watchlist.length} movie${watchlist.length > 1 ? "s" : ""} saved`;


    const savedMovies =
        movies.filter(movie =>
            watchlist.includes(movie.id)
        );


    savedMovies.forEach(movie => {

        const card =
            createMovieCard(movie);

        watchlistGrid.appendChild(card);

    });

}


/* =====================================
   OPEN MOVIE MODAL
===================================== */

function openMovieModal(movie) {

    currentMovieId = movie.id;


    modalPoster.className =
        `modal-poster ${movie.poster}`;

    modalPoster.innerHTML =
        `<span>${movie.emoji}</span>`;


    modalGenre.textContent =
        movie.genre;


    modalTitle.textContent =
        movie.title;


    modalYear.textContent =
        movie.year;


    modalRating.textContent =
        movie.rating;


    modalDuration.textContent =
        movie.duration;


    modalDescription.textContent =
        movie.description;


    updateModalButton();


    movieModal.classList.add("show");

    document.body.style.overflow = "hidden";

}


/* =====================================
   UPDATE MODAL WATCHLIST BUTTON
===================================== */

function updateModalButton() {

    if (watchlist.includes(currentMovieId)) {

        modalWatchlistButton.textContent =
            "❤️ Remove from Watchlist";

    } else {

        modalWatchlistButton.textContent =
            "♡ Add to Watchlist";

    }

}


/* =====================================
   MODAL WATCHLIST
===================================== */

modalWatchlistButton.addEventListener(
    "click",
    () => {

        toggleWatchlist(currentMovieId);

    }
);


/* =====================================
   CLOSE MODAL
===================================== */

function closeMovieModal() {

    movieModal.classList.remove("show");

    document.body.style.overflow = "auto";

}


closeModal.addEventListener(
    "click",
    closeMovieModal
);


/* Close when clicking outside */

movieModal.addEventListener(
    "click",
    event => {

        if (event.target === movieModal) {

            closeMovieModal();

        }

    }
);


/* Close with ESC */

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Escape" &&
            movieModal.classList.contains("show")
        ) {

            closeMovieModal();

        }

    }
);


/* =====================================
   INITIAL LOAD
===================================== */

displayMovies(movies);

displayWatchlist();

updateWatchlistCount();