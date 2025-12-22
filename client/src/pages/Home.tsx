import { Link } from 'react-router-dom'
import '../styles/home.css'

const Home = () => {
  return (
    <div className="home">
      <div className="home-card">
        <h1>Welcome to My Blog</h1>
        <p>
          Share your thoughts, read stories, and connect with others.
        </p>

        <div className="home-buttons">
          <Link to="/login" className="btn primary">
            Login
          </Link>

          <Link to="/register" className="btn secondary">
            Register
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Home
