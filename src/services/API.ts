import type { apiResponse, Characters} from "../@types";

export async function getCharacters(): Promise<any> {
    try{
        const response = await fetch('https://rickandmortyapi.com/api/character');
        const data: apiResponse = await response.json();
        return data
    }catch(e){
        console.error(e);
    }
}

export default async function getSingleCharacter(id: number): Promise<any>{
    try{
        const response = await fetch(`https://rickandmortyapi.com/api/character/${id}`);
        const data: Characters = await response.json();
        return data
    }catch(e){
        console.error(e)
    }
}

