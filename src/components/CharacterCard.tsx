import {Icon} from '@iconify/react';
import { colorIcon, colorIconGender, iconNameGender, iconNameSpieces, iconNameStatus, type CharacterProps } from '../@types/CharacterCard';
import useCharacters from '../hooks/useCharacters';

export default function CharacterCard({character}: CharacterProps){
    
    const {getIdCharacter} = useCharacters();
    return(
        <div className="max-auto px-4 py-8 ">
                <div className="flex items-center justify-center flex-col 
                bg-green-700 shadow-md p-8 rounded-md w-70 h-120">
                    <img className="w-50 h-50 rounded-lg" src={character.image} />
                        <h2 onClick={()=> getIdCharacter(character.id)} className="flex justify-center text-3xl
                        hover:text-white cursor-pointer active:text-green-500  p-2">
                            {character.name}
                        </h2>
                    <div className=" flex flex-col justify-center items-center">
                        <div className="flex flex-row-reverse justify-center items-center gap-2">
                            <p>{character.status === "unknown" ? '' : character.status}</p>
                            <Icon
                            className={`${colorIcon[character.status]}`}
                            icon={iconNameStatus[character.status]} 
                            width="18" height="18" />
                        </div>

                        <div className="flex flex-row-reverse justify-center items-center gap-2">
                            <p>{character.species}</p>
                            <Icon
                            icon={iconNameSpieces[character.species]}
                            width="18" height="18"
                            />
                        </div>

                        <div className="flex flex-row-reverse justify-center items-center gap-2">
                            <p>{character.gender === 'unknown' ? 'desconhecido' : character.gender}</p>
                            <Icon
                            className={colorIconGender[character.gender]}
                            icon={iconNameGender[character.gender]}
                            width="18" height="18"
                            />  
                        </div>

                        
                    </div>
            </div>
        </div>
    )
}