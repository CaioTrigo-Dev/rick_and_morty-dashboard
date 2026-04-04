import CharacterCard from "../components/CharacterCard";
import NavBar from "../components/NavBar";
import useCharacters from "../hooks/useCharacters";

export default function Home(){
    const {characters, error, loading} = useCharacters();

    if(error) return <div>{error}</div>
    if(loading) return <div>{loading}</div>
    return(
        <main >
            <NavBar/>
            <div className="flex flex-wrap gap-2 items-center justify-center">
                {characters.map((item)=> (
                    <CharacterCard key={item.id} character={item}/>
                ))}     
            </div>
        </main>
    )
}