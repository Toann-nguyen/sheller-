import { ListDataProvider2 } from "../../../based/providers/data-provider2";
import { ProductAPI } from "../../../based/servers";

export class ListProductProvider extends ListDataProvider2<any, any, any> {

    constructor(private type: string | null = "simple,group,bundle") {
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
    async fetchDetail(id): Promise<any> {
        let res = await ProductAPI.detailProduct(id);
        return res.Data.data;
    }


    async fetchInternal(filter: any, page: number, page_size: 15): Promise<{ count: number; offset: number; list: any[]; }> {
        const res = await ProductAPI.listProduct({ type: this.type, page: page, page_size: page_size, ...filter })
        return {
            list: res.Data.data,
            count: res.Data.total_by_filter,
            offset: 0
        }
    }
}