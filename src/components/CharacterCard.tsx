import type { Characters, Status} from "../@types"
import {Icon} from '@iconify/react';

interface CharacterProps{
    character: Characters;
}
export default function CharacterCard({character}: CharacterProps){

    const iconName: Record<Status, string> = {
        Alive: "mdi:heart",
        Dead: "mdi:heart-off",
        unknown: "mingcute:question-fill"
    }

    const colorIcon: Record<Status, string> = {
        Alive: "text-red-500",
        Dead: "text-black",
        unknown: "text-gray-600"
    }
    return(
        <div className="max-auto px-4 py-8 ">
                <div className="flex items-center justify-center flex-col bg-green-700 shadow-md p-8 rounded-md w-70 h-120">
                    <img className="w-50 h-50 rounded-lg" src={character.image} />
                        <h2 className="flex justify-center text-3xl
                        hover:text-white cursor-pointer active:text-green-500  p-2">
                            {character.name}
                        </h2>
                    <div className="m-2 p-4 flex flex-col justify-center items-center">
                        <div className="flex flex-row-reverse justify-center items-center font-mono">
                            <p>{character.status === "unknown" ? '' : character.status}</p>
                            <Icon
                            className={`${colorIcon[character.status]}`}
                            icon={iconName[character.status]} 
                            width="12" height="12" />
                        </div>

                        <div>
                            <p>{character.species}</p>
                        </div>

                        <div>
                            <p>{character.gender}</p>  
                        </div>

                    </div>
            </div>
        </div>
    )
}