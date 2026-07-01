import { AddvanceSettingAPI, SystemAPI } from "../../../based/servers";



export class GsoAddressUseCase {
    constructor() {

    }

    async fetchNation(): Promise<any> {
        const res: { Status: boolean, data: any[] } = await SystemAPI.mockNations(true, 1000);
        if (res.Status) {
            return {
                data: res.data,
            }
        }

    }

    async fetchProvince(): Promise<any> {
        const res = await AddvanceSettingAPI.listProvinceCodeConvert()
        return {
            data: res.Data.data,
            status: res.Status,
            message: res.Message
        }
    }

    async fetchDistrict(id): Promise<any> {
        const res = await AddvanceSettingAPI.listDistrictCodeConvert(id)
        return {
            data: res.Data.data,
            status: res.Status,
            message: res.Message
        }
    }
    async fetchWard(id): Promise<any> {
        const res = await AddvanceSettingAPI.listWardCodeConvert(id)
        return {
            data: res.Data.data,
            status: res.Status,
            message: res.Message
        }
    }

}



