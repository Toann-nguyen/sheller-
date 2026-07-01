import { AddvanceSettingAPI } from "../../../based/servers";
import { ResponseUseCase } from "../../../models";
import { BankAccountModel } from "../../../models/bank-account-model";

export class BankAccountUseCase {
    constructor() {

    }

    async fetchInternal(): Promise<{ list: BankAccountModel[]; }> {
        let res = await AddvanceSettingAPI.getListBankAccount()
        return {
            list: res.Data.data
        }
    }

    async updateInternal(id: number, param): Promise<ResponseUseCase<BankAccountModel>> {
        let res = await AddvanceSettingAPI.updateBankAccount(id, param)
        let responseUC: ResponseUseCase<BankAccountModel> = {
            status: res.Status,
            data: res.Data.data,
            message: res.Message
        }
        return responseUC;
    }

    async getDetailInternal(id: number): Promise<ResponseUseCase<BankAccountModel>> {
        let res = await AddvanceSettingAPI.getDetailBankAccount(id)
        let responseUC: ResponseUseCase<BankAccountModel> = {
            status: res.Status,
            data: res.Data.data,
            message: res.Message
        }
        return responseUC;
    }

}
