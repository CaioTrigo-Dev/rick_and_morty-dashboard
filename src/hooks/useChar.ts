import { useEffect, useState } from "react";
import getSingleCharacter from "../services/API";
import useCharacters from "./useCharacters";
import { useParams } from "react-router-dom";
import type { Characters } from "../@types";
export default function useChar(){
    
    type routerParams = {
        id: string;
    }

    const {setError, setLoading} = useCharacters()
    const [character, setCharacter] = useState<Characters | null>(null);
    const {id} = useParams<routerParams>();

    useEffect(()=>{
        const fetchData =  async (): Promise<void> => {
                        const data = await getSingleCharacter(Number(id));
                        if(!data){
                            setError('Erro na API');
                        }
                        setCharacter(data);
                        setLoading(false);
                    }
        fetchData();

    });
    
    
    return{
        character,
        setCharacter,
        setError,
        setLoading,
        id
    }
}