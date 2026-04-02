
export type Status = "Alive" | "Death" | unknown;
export type Gender = "Female" | "Male" | unknown;

export interface Caracteres {
    id: number,
    name: string,
    status: Status,
    species: string,
    type: string,
    gender: Gender
    image: string,
    url: string
}

