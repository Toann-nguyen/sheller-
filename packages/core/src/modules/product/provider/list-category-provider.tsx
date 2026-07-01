import { ListDataProvider2 } from "../../../based/providers/data-provider2";
import { ProductAPI } from "../../../based/servers";

export class ListCategoryProvider extends ListDataProvider2<any, any, any> {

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
        // let res = await apiWrapper(apiConnector.systemStaticPage.systemStaticPageAdminDeleteDelete({id_in:id}));
        return true;
    }
    // async fetchDetail(id): Promise<any> {
    //     let res = await AttributeAPI.detailAttributeSet(id);
    //     return res.Data.data;
    // }

    async fetchInternal(filter: any, page: number, page_size: 15): Promise<{ count: number; offset: number; list: any[]; }> {
        const res = await ProductAPI.listCategories({ is_not_variant: true, page: page, page_size: page_size, ...filter })
        return {
            list: res.Data.data,
            count: res.Data.total,
            offset: 0
        }
    }

    async updateStatusCategory(id, param): Promise<any> {
        let res = await ProductAPI.updateCategories(id, param);
        return res;
    }

    async deleteCategory(id): Promise<boolean> {
        let res = await ProductAPI.deleteCategory(id);
        return true;
    }
}