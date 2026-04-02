import useCharacters from "./hooks/useCharacters"


function App() {
  const {characters} = useCharacters();
  return(
    <div>
      <h1>
        {characters.map((e)=> (
          <p key={e.id}>
            <img src={e.image} />
            {e.name}
          </p>
        ))}
      </h1>
    </div>
  )
}

export default App
