import moment from "moment";
import { responseError, responseSuccess } from "../../../based/common";
import { dataURLs } from "../../../based/configs";
import { AuthAPI, setBaseUrl, setToken } from "../../../based/servers";
import { ResponseUseCase } from "../../../models/response-usecase-model";
import { useCoreStores } from "../../../stores";

export class LoginUseCase {
    constructor(private companyCode: string, private username: string, private password: string) {

    }

    async process(): Promise<ResponseUseCase<any>> {
        const { sessionStore, userStore, cacheStore } = useCoreStores();
        let checkComany = dataURLs.find(x => x.companyCode === this.companyCode.trim())
        if (!checkComany) return responseError("Mã công ty không tồn tại");
        setBaseUrl(checkComany.domain)
        let param = {
            username: this.username,
            password: this.password,
        }
        let res = await AuthAPI.login(param);
        if (res.Status) {
            sessionStore.time_session = moment().valueOf();
            sessionStore.username = this.username;
            sessionStore.companyCode = sessionStore?.infoCompany?.id;
            sessionStore.baseURL = checkComany.domain;
            setToken(res.Data.data.token);
            sessionStore.session = {
                token: res.Data.data.token,
                // fullname: res.Data.data.fullname,
                // username: res.Data.data.username,
                // password: this.password,
                // companyCode: sessionStore.companyCode,
                // companyInfo: sessionStore.infoCompany,
            };
            userStore.onAddUser(sessionStore.session);

            return responseSuccess();
        }
        else {
            return responseError(res.Message);
        }

    }
}


export class LoginV2UseCase {
    constructor(private username: string, private password: string) {

    }

    async process(): Promise<ResponseUseCase<any>> {
        const { sessionStore, userStore } = useCoreStores();
        let param = {
            username: this.username,
            password: this.password,
        }
        let res = await AuthAPI.login(param);
        if (res.Status) {
            sessionStore.time_session = moment().valueOf();
            sessionStore.username = this.username;
            sessionStore.session = {
                token: res.Data.data.token,
            };
            setToken(res.Data.data.token);
            userStore.onAddUser(sessionStore.session);

            return responseSuccess();
        }
        else {
            return responseError(res.Message);
        }

    }
}