import {useHistory, Link} from 'react-router-dom'
import {useState} from 'react'
import './Navbar.css'

const Navbar = () => {
  const history = useHistory()
  const [searchInput, setSearchInput] = useState('')

  const onSearch = () => {
    if (searchInput.trim()) {
      history.push(`/search?query=${encodeURIComponent(searchInput)}`)
    }
  }

  return (
    <nav className="nav-container">
      <Link to="/" className="home-link">
        <h1 className="nav-title">movieDB</h1>
      </Link>
      <div className="search-container" role="textbox">
        <input
          type="search"
          placeholder="Search.."
          value={searchInput}
          onChange={event => setSearchInput(event.target.value)}
          className="search-input"
        />
        <button type="button" onClick={onSearch} className="page-button">
          Search
        </button>
      </div>

      <div className="button-container">
        <button
          type="button"
          onClick={() => history.push('/')}
          className="page-button"
        >
          Popular
        </button>
        <button
          type="button"
          onClick={() => history.push('/top-rated')}
          className="page-button"
        >
          Top Rated
        </button>
        <button
          type="button"
          onClick={() => history.push('/upcoming')}
          className="page-button"
        >
          Upcoming
        </button>
      </div>
    </nav>
  )
}

export default Navbar
