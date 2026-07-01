export class ResponseUseCase<T> {
    status!: boolean;
    message?: string;
    localMessage?: string;
    data?: T
}