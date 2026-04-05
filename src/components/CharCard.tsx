import { Icon } from "@iconify/react"
import { type CharacterProps } from "../@types/CharacterCard"
import { useNavigate } from "react-router-dom"

export default function CharCard({character}: CharacterProps){
    const navigate = useNavigate();
    function returnHome(): void{
        navigate('/');
    }
    return(
        <div className="flex justify-center px-4 py-8 ">
            {character ? <div className="flex items-center flex-col 
                bg-green-700 shadow-xl p-8 gap-10 rounded-md w-150 h-200 relative">
                    <Icon 
                    className="absolute top-4 left-4 text-white hover:scale-110 transition-transform cursor-pointer" 
                    icon="ri:arrow-left-line" width="30" height="30"
                    onClick={()=> returnHome()}/>
                    <img 
                    src={character.image}
                    className="rounded-sm shadow-2xl"/>
                    <h1 className="font-extrabold text-4xl ">{character.name}</h1>
                <div className="flex flex-col p-16 gap-4 items-center 
                rounded-sm w-120 h-70 bg-green-200 shadow-2xl font-mono">
                    <p>{character.gender}</p>
                    <p>{character.status}</p>
                    <p>{character.species}</p>
                    <p>{character.origin.name === "unknown" 
                    ? 'Planeta desconhecido': character.origin.name}</p>
                </div>
            </div> : 'Não foi Encontrado o Personagem'}
        </div>
    )
}