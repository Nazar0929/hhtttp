
const API_KEY = "18188357-f4f7227fb1d75633c3fc75085"
const BASE_URL = "https://pixabay.com/api/"

export const fetchImages = (quary, page = 1) => {
    return fetch(`${BASE_URL}?key=${API_KEY}&q=${quary}&page=${page}&orientation=vertical&per_page=12`).then(res=>res.json())
}