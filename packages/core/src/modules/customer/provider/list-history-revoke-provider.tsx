import { ListDataProvider2 } from "../../../based/providers/data-provider2";
import { CustomerAPI } from "../../../based/servers";

export class ListHistoryRevokeCustomerProvider extends ListDataProvider2<any, any, any> {

    constructor(private id: number) {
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
        return true;
    }
    async fetchDetail(id: string): Promise<any> {
        //    let res = await apiWrapper(apiConnector.systemStaticPage.systemStaticPageAdminDetail(id));
        //    return res;
    }


    async fetchInternal(): Promise<{ count: number; offset: number; list: any[]; }> {
        const res = await CustomerAPI.historyRevoke(this.id)
        return {
            list: res.Data.data,
            count: res.Data.total,
            offset: 0
        }
    }
}