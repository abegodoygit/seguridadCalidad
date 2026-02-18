class Validation {
    field?: string
    message?: string
}
export class Response<T> {
    code?: string
    data?: T
    token?: string
    content?: T
    error?: string
    title?: string
    messages?: string[]
    mensaje?: string
    mensajeInteno?: string
    success?: boolean
    validations?: Validation[]
    totalElements?: number
}