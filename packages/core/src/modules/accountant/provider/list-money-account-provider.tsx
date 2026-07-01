import { ListDataProvider2 } from "../../../based/providers/data-provider2";
import { PaymentsAPI } from "../../../based/servers";


export class ListMoneyAccountProvider extends ListDataProvider2<any, any, any> {

    constructor() {
        super();
    }

    async createInternal(c: any): Promise<any> {
        // let res = await apiWrapper(apiConnector.systemStaticPage.systemStaticPageAdminCreateCreate(c));
        // return res;
    }

    async updateInternal(u: any): Promise<any> {
        // let res = await apiWrapper(apiConnector.systemStaticPage.systemStaticPageAdminUpddateUpdate(u));
        // return res;
    }

    async deleteInternal(id: (string)[]): Promise<boolean> {
        let res = await PaymentsAPI.listAccounts(id)
        return true;
    }
    async fetchDetail(id: string): Promise<any> {
        //    let res = await apiWrapper(apiConnector.systemStaticPage.systemStaticPageAdminDetail(id));
        //    return res;
    }


    async fetchInternal(filter: any, page: number, page_size: 15): Promise<{ count: number; offset: number; list: any[]; }> {
        const res = await PaymentsAPI.listAccounts({ page: page, page_size: page_size, ...filter })
        console.log("DATA ACCOUNT RES", res)
        return {
            list: res.Data.data,
            count: res.Data.total_by_filter,
            offset: 0
        }
    }
}