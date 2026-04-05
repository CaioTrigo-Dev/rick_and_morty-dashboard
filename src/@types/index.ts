
export type Status = "Alive" | "Dead" | "unknown";
export type Gender = "Female" | "Male" | "unknown";

export interface info{
    count: number,
    pages: number
}

export interface Characters {
    id: number,
    name: string,
    status: Status,
    species: string,
    type: string,
    gender: Gender
    image: string,
    url: string,
    origin:OriginProps 
}
export interface OriginProps{
    name: string,
    url: string
}


export interface apiResponse{
    info: {
        count: number,
        pages: number
    }
    results: Characters[]
}