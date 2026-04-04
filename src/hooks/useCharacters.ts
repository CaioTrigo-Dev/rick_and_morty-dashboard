import { useEffect, useState } from "react"
import { getCharacters } from "../services/API";
import type { Characters } from "../@types";

export default function useCharacters(){

    const [characters, setCharacters] = useState<Characters[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string>('');
    useEffect(()=>{
            const fetchData =  async (): Promise<void> => {
                const data = await getCharacters();
                if(!data){
                    setError('Erro na API');
                }
                setCharacters(data.results);
                setLoading(false);
            }
            fetchData();
    }, []);


    return{
        characters,
        setCharacters,
        loading,
        setLoading,
        error,
        setError
    }
}