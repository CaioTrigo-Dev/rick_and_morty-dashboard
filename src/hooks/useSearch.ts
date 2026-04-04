import { useState } from "react"
import type { Characters } from "../@types";

export default function useSearch(allCharacters: Characters[]){

    const [searchTerm, setSearchTerm]  = useState<string>('');
    
    const filterByNameCharacter = allCharacters ? allCharacters.filter((char)=>
        char.name.toLowerCase().includes(searchTerm.toLowerCase())
    ): [];

    return{
        searchTerm,
        setSearchTerm,
        filterByNameCharacter,
    }
}