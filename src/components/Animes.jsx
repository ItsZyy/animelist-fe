import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

export default function Animes() {
  const [animes, setAnimes] = useState([])

  useEffect(() => {
    setAnimes([
      { id: 1, title: "Attack on Titan S1", runtime: 300 },
      { id: 2, title: "Attack on Titan S2", runtime: 300 },
      { id: 3, title: "Attack on Titan S3", runtime: 300 },
    ])
  }, [])

  return (
    <>
      <h2>Anime List</h2>
      <ul>
        {animes.map((anime) => (
          <li key={anime.id}>
            <Link to={`/animes/${anime.id}`}>{anime.title}</Link>
          </li>
        ))}
      </ul>
    </>
  )
}
