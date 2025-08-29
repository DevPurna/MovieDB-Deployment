import {useEffect, useState} from 'react'
import {useParams} from 'react-router-dom'
import './SingleMovie.css'

const SingleMovieDetails = () => {
  const [movieData, setMovieData] = useState([])
  const [cast, setCast] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  const {id} = useParams()

  useEffect(() => {
    const getData = async () => {
      const movieRes = await fetch(
        `https://api.themoviedb.org/3/movie/${id}?api_key=c57d9c611929fc8370a34d486807daba&language=en-US`,
      )
      const mvData = await movieRes.json()

      const castRes = await fetch(
        `https://api.themoviedb.org/3/movie/${id}/credits?api_key=c57d9c611929fc8370a34d486807daba&language=en-US`,
      )
      const castData = await castRes.json()

      setMovieData(mvData)
      setCast(castData.cast || [])
      setIsLoading(false)
    }

    getData()
  }, [id])

  if (isLoading || !movieData) {
    return <p>Loading...</p>
  }

  const backdropUrl = movieData.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movieData.backdrop_path}`
    : 'none'

  return (
    <div className="parent-container">
      <div className="movie-details">
        {/* dynamic blurred bg */}
        <div
          className="blurred-background"
          style={{backgroundImage: `url(${backdropUrl})`}}
        />
        <div className="overlay" />
        <img
          className="single-movie-img"
          alt={movieData.title}
          src={`https://image.tmdb.org/t/p/w500${movieData.poster_path}`}
        />
        <div className="text-container">
          <h2 className="movie-title">{movieData.title}</h2>
          <p className="movie-rating">
            ⭐ {movieData.vote_average.toFixed(1)} / 10
          </p>

          <p>
            <strong>Tagline: </strong>
            {movieData.tagline}
          </p>
          <p>
            <strong>Overview: </strong>
            {movieData.overview}
          </p>
          <p>
            <strong>Release Date: </strong>
            {movieData.release_date}
          </p>
          <p>
            <strong>Runtime: </strong>
            {movieData.runtime} minutes
          </p>
          <p>
            <strong>Genres: </strong>
            {movieData.genres.map(g => g.name).join(', ')}
          </p>
          <p>
            <strong>Language: </strong>
            {movieData.spoken_languages[0]?.english_name}
          </p>
          <p>
            <strong>Budget:</strong> ${movieData.budget.toLocaleString()}
          </p>
          <p>
            <strong>Revenue:</strong> ${movieData.revenue.toLocaleString()}
          </p>
          <p>
            <strong>Status:</strong> {movieData.status}
          </p>
          <p>
            <strong>Homepage: </strong>
            <a
              href={movieData.homepage}
              target="_blank"
              rel="noopener noreferrer"
            >
              {movieData.homepage}
            </a>
          </p>
        </div>
      </div>

      {/* CAST */}
      <div className="cast-details">
        {cast.slice(0, 9).map(actor => (
          <div className="cast-card" key={actor.cast_id}>
            <img
              className="profile-img"
              src={
                actor.profile_path
                  ? `https://image.tmdb.org/t/p/w200${actor.profile_path}`
                  : 'https://via.placeholder.com/100x150?text=No+Image'
              }
              alt={actor.name}
            />
            <p className="actor-name">{actor.name}</p>
            <p className="character-name">{actor.character}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default SingleMovieDetails
