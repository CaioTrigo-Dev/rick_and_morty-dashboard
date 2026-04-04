import type { SearchProps } from "../@types/Search";


export default function Search({value, onChange}: SearchProps){

    return(
        <div className="flex justify-center items-center">
            <input
            value={value}
            onChange={(e)=> onChange(e.target.value)}
            placeholder="Rick Sanchez" 
            type="text" 
            className="w-70 m-10 px-4 py-2 border border-green-300 rounded-lg focus:outline-none 
            focus:ring-2 focus:ring-green-500 focus:border-green-500 bg-white"/>
        </div>
    )
}