export class ResponseUseCase<T> {
    status!: boolean;
    message?: string;
    data?: T
}