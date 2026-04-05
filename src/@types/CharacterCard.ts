import type { Characters, Gender, Status } from ".";

export interface CharacterProps{
    character: Characters; 
}


export const iconNameStatus: Record<Status, string> = {
    Alive: "mdi:heart",
    Dead: "mdi:heart-off",
    unknown: "mingcute:question-fill"
}

export const colorIcon: Record<Status, string> = {
    Alive: "text-red-500",
    Dead: "text-black",
    unknown: "text-gray-600"
}

export const iconNameSpieces: Record<string, string> = {
    Human: "mdi:human",
    Alien: "mdi:alien",
    unknown: "mingcute:question-fill"
}

export const iconNameGender: Record<Gender, string> = {
    Male: "grommet-icons:restroom-men",
    Female: "material-symbols:woman",
    unknown: "mingcute:question-fill"
}
export const colorIconGender: Record<Gender, string> = {
    Male: "text-blue-500",
    Female: "text-pink-500",
    unknown: "text-black"
}
