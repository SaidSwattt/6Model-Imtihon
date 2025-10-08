import movies from "./movies.js"

let input = document.querySelector('#input1')
let button = document.querySelector('button')
let select = document.querySelectorAll('select')
let cards = document.querySelector("section")

function getAllMovies(movieList) {
    cards.innerHTML = "" // очищаем перед добавлением
    movieList.forEach(item => {
        let card = document.createElement("div")
        card.innerHTML = `
            <div class="card bg-[#333333] text-white w-[385px] h-[468px] shadow-sm">
              <figure class="px-4 pt-4">
                <img
                  src="${item.ImageURL}"
                  alt="${item.Title}"
                  class="rounded-xl" />
              </figure>
              <div class="card-body items-center text-center">
                <h2 class="card-title">${item.Title}</h2>
                <p>${item.movie_year}, ${item.language}, ${item.runtime} мин, ⭐ ${item.imdb_rating}</p>
                <p>${item.Categories}</p>
                <div class="card-actions">
                  <button class="btn btn-primary">More Info</button>
                </div>
              </div>
            </div>
        `
        cards.append(card)
    })
}

button.addEventListener('click', (event) => {
    event.preventDefault()
    const query = input.value.trim().toLowerCase()
    const category = select[0].value
    const sortOrder = select[1].value

    const selection = movies.filter(item => {
        const title = item?.Title?.toLowerCase() || ""
        const categories = item.Categories?.toLowerCase() || ""
        // если категория = "All", не фильтруем по ней
        const matchCategory = category === "All" || categories.includes(category.toLowerCase())
        return title.includes(query) && matchCategory
    })

    // сортировка
    if (sortOrder === "asc") {
        selection.sort((a, b) => a.imdb_rating - b.imdb_rating)
    } else if (sortOrder === "desc") {
        selection.sort((a, b) => b.imdb_rating - a.imdb_rating)
    }

    getAllMovies(selection)
})

// отображаем все фильмы при загрузке
getAllMovies(movies)
