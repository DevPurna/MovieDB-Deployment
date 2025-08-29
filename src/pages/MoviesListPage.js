import {useEffect, useState} from 'react'
import {useHistory, useLocation} from 'react-router-dom'
import './MoviesList.css'

const MoviesListPage = ({fetchUrl = '', searchMode = false, title = ''}) => {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const history = useHistory()
  const location = useLocation()
  const query = new URLSearchParams(location.search).get('query')
  const [page, setPage] = useState(1)

  const apiUrl = searchMode
    ? `https://api.themoviedb.org/3/search/movie?api_key=c57d9c611929fc8370a34d486807daba&language=en-US&query=${encodeURIComponent(
        query || '',
      )}&page=${page}`
    : `${fetchUrl}&page=${page}`

  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true)
      try {
        const res = await fetch(apiUrl)
        const data = await res.json()
        setMovies(data.results || [])
      } catch (err) {
        setMovies([])
      } finally {
        setLoading(false)
      }
    }
    if (!searchMode || query) fetchMovies()
  }, [apiUrl, searchMode, query])

  const handleNext = () => setPage(prev => prev + 1)
  const handlePrev = () => {
    if (page > 1) setPage(prev => prev - 1)
  }

  return (
    <div className="movies-page">
      <h1 className="title">{title}</h1>
      {loading && <p>Loading...</p>}
      {!loading && movies.length === 0 && (
        <p>{searchMode ? `No results for "${query}"` : 'No movies found.'}</p>
      )}
      {!loading && movies.length > 0 && (
        <div className="home-container">
          {movies.map(movie => (
            <div
              key={movie.id}
              className="movie-container"
              role="button"
              tabIndex={0}
              onClick={() => history.push(`/movie/${movie.id}`)}
              onKeyDown={e => {
                if (e.key === 'Enter' || e.key === ' ') {
                  history.push(`/movie/${movie.id}`)
                }
              }}
            >
              <img
                className="movie-img"
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
              />
              <h3 className="movie-title">{movie.title}</h3>
              <p className="movie-rating">⭐ {movie.vote_average}</p>
              <button
                type="button"
                className="details-button"
                onClick={e => {
                  e.stopPropagation()
                  history.push(`/movie/${movie.id}`)
                }}
              >
                View Details
              </button>
            </div>
          ))}
        </div>
      )}
      <div className="pagination">
        <button
          type="button"
          onClick={handlePrev}
          disabled={page === 1}
          aria-label="Prev"
          className="pagin-button"
        >
          Prev
        </button>
        <p>{page}</p>
        <button
          type="button"
          onClick={handleNext}
          className="pagin-button"
          aria-label="Next"
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default MoviesListPage
