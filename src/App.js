import {BrowserRouter, Switch, Route} from 'react-router-dom'
import Navbar from './components/Navbar'
import MoviesListPage from './pages/MoviesListPage'
import SingleMovieDetails from './pages/SingleMovieDetails'

const API_KEY = 'c57d9c611929fc8370a34d486807daba'
const BASE = 'https://api.themoviedb.org/3/movie'

const App = () => (
  <BrowserRouter>
    <Navbar />
    <Switch>
      <Route
        exact
        path="/"
        render={() => (
          <MoviesListPage
            title="Popular"
            fetchUrl={`${BASE}/popular?api_key=${API_KEY}&language=en-US`}
          />
        )}
      />
      <Route
        exact
        path="/top-rated"
        render={() => (
          <MoviesListPage
            title="Top Rated"
            fetchUrl={`${BASE}/top_rated?api_key=${API_KEY}&language=en-US`}
          />
        )}
      />
      <Route
        exact
        path="/upcoming"
        render={() => (
          <MoviesListPage
            title="Upcoming"
            fetchUrl={`${BASE}/upcoming?api_key=${API_KEY}&language=en-US`}
          />
        )}
      />
      <Route
        exact
        path="/search"
        render={() => <MoviesListPage title="Search" searchMode />}
      />
      <Route exact path="/movie/:id" component={SingleMovieDetails} />
    </Switch>
  </BrowserRouter>
)

export default App
