import { Icon } from "@iconify/react";
import useCharacters from "../hooks/useCharacters"

export default function Loading(){
    const {loading} = useCharacters();
    return(
        <div>
            {loading ? <Icon icon="line-md:loading-loop" width="70" height="70" /> : ''}
        </div>
    )
}