export type PetQueryParams = {
    species?:string,
    adopted?: 'true' | 'false'
}

export enum Status {
    SUCCESS = "success",
    ERROR = "error"
}

export type ResponseResult = {
    status: Status,
    message: any
}