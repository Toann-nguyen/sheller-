import { ResponseUseCase } from "../../../models";

export const responseSuccess = (data?: any, message?: string) => {
    let res: ResponseUseCase<any> = {
        status: true,
        message: message,
        data: data
    }
    return res;
}

export const responseError = (message?: string) => {
    let res: ResponseUseCase<any> = {
        status: false,
        message: message,
    }
    return res;
}