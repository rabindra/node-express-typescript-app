export type Pet = {
    id: number,
    name: string,
    species: string,
    adopted: boolean,
    age: number
}
export const pet: Pet = {
    id: 1,
    name: "Rubik",
    species: "Cat",
    adopted: true,
    age: 3
}


export const pets: Pet[] = [
    pet,
    {
        id:2,
        name: 'Pickel',
        species: 'Dog',
        adopted: false,
        age: 5
    }
]

export default pet;