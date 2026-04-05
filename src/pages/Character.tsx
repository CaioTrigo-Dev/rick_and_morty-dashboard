import CharCard from "../components/CharCard";
import Loading from "../components/Loading";
import useChar from "../hooks/useChar";

export default function Character(){

    const {character} = useChar(); 

    return(
        <div>
            {character ? <CharCard character={character}/> : <Loading/> }
        </div>
    )
}