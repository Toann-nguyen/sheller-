import { SystemAPI } from "../../../based/servers";

export class SystemUseCase {
    constructor() {

    }
    async fetchMenuInternal(): Promise<any> {
        const res = await SystemAPI.listMenu()
        return res.Data
    }
    async fetchSystemInternal(): Promise<any> {
        const res = await SystemAPI.listSytem()
        return res.Data
    }
}



