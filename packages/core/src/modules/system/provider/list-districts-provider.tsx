import { ListDataProvider2 } from "../../../based/providers/data-provider2";
import { SystemAPI } from "../../../based/servers";

export class ListDistrictsProvider extends ListDataProvider2<any, any, any> {

    constructor(private province_gso_id: string) {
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
        // let res = await apiWrapper(apiConnector.systemStaticPage.systemStaticPageAdminDeleteDelete({id_in:id}));
        return true;
    }
    async fetchDetail(id: string): Promise<any> {
        //    let res = await apiWrapper(apiConnector.systemStaticPage.systemStaticPageAdminDetail(id));
        //    return res;
    }


    async fetchInternal(filter: any, page: number, page_size: 15): Promise<{ count: number; offset: number; list: any[]; }> {
        const res = await SystemAPI.districs(this.province_gso_id, filter)
        return {
            list: res.Data.data,
            count: res.Data.total,
            offset: 0
        }
    }
}