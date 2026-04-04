import CharacterCard from "../components/CharacterCard";
import NavBar from "../components/NavBar";
import Search from "../components/Search";
import useCharacters from "../hooks/useCharacters";
import useSearch from "../hooks/useSearch";

export default function Home(){
    const {characters, error, loading} = useCharacters();
    const {filterByNameCharacter, searchTerm, setSearchTerm} = useSearch(characters);
    
    if(error) return <div>{error}</div>
    if(loading) return <div>{loading}</div>
    
    return(
        <main >
            <NavBar/>
            <Search value={searchTerm} onChange={setSearchTerm}/>
            <div className="flex flex-wrap gap-2 items-center justify-center">
                {filterByNameCharacter.length > 0 ? filterByNameCharacter.map((item)=> (
                    <CharacterCard key={item.id} character={item}/>
                )): "Não encontrei esse Personagem"}     
            </div>
        </main>
    )
}