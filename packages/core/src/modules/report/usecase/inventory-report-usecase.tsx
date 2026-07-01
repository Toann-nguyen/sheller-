import { ReportAPI } from "../../../based/servers";

export class InventoryReportUseCase {
    constructor() {

    }
    async fetchInternal(filter: any, page: number, page_size: number = 25): Promise<{
        count: number; offset: number; list: any;
        begin_period_amount?: number,
        end_period_amount?: number,
        import_in_period_amount?: number,
        export_in_period_amount?: number,

    }> {
        const res = await ReportAPI.listExportImportWarehouse({ page: page, page_size: page_size, ...filter });
        // let data = res.Data.data?.map((item) => {
        //     return {
        //         ...item,
        //     }
        // })
        return {
            list: res.Data.data?.data || [],
            count: res.Data.total,
            offset: 0,
            begin_period_amount: res.Data.data?.begin_period_amount || 0,
            end_period_amount: res.Data.data?.end_period_amount || 0,
            import_in_period_amount: res.Data.data?.import_in_period_amount || 0,
            export_in_period_amount: res.Data.data?.export_in_period_amount || 0,
        }
    }

}
