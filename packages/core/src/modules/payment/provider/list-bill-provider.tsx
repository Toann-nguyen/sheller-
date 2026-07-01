import moment from "moment";
import { ListDataProvider2 } from "../../../based/providers/data-provider2";
import { OrderAPI } from "../../../based/servers";
export class ListBillProvider extends ListDataProvider2<any, any, any> {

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
        // let res = await OrderAPI.cancelOrder(id)
        return true;
    }
    async fetchDetail(id: string): Promise<any> {
        //    let res = await apiWrapper(apiConnector.systemStaticPage.systemStaticPageAdminDetail(id));
        //    return res;
    }


    async fetchInternal(filter: any, page: number, page_size: 15): Promise<{ count: number; offset: number; list: any[]; }> {
        const res = await OrderAPI.listBills({ page: page, page_size: page_size, ...filter })
        this.groupContact(res.Data.data)
        return {
            list: res.Data.data,
            count: res.Data.total_by_filter,
            offset: 0
        }
    }

    groupContact(newData) {
        let data = [...this.data, ...newData]
        let fieldSort = this.filter.advanceSort.type;
        let today = data.filter(x => moment(x[fieldSort], 'YYYY/MM/DD HH:mm:ss').format('DD/MM/YYYY') === moment().format('DD/MM/YYYY'));
        let dataToday = {
            title: 'Hôm nay',
            data: today,
        }

        let yesterday = data.filter(x => moment(x[fieldSort], 'YYYY/MM/DD HH:mm:ss').format('DD/MM/YYYY') === moment().add(-1, 'day').format('DD/MM/YYYY'));
        let dataYesterday = {
            title: 'Hôm qua',
            data: yesterday
        }

        let week = data.filter(x => moment(x[fieldSort], 'YYYY/MM/DD HH:mm:ss').valueOf() > moment().startOf('week').valueOf() && moment(x[fieldSort], 'YYYY/MM/DD HH:mm:ss').valueOf() < moment().add(-1, 'day').valueOf());
        let dataWeek = {
            title: 'Tuần nay',
            data: week
        }
        let weekYester = data.filter(x => moment(x[fieldSort], 'YYYY/MM/DD HH:mm:ss').valueOf() > moment().startOf('week').add(-1, 'week').valueOf() && moment(x[fieldSort], 'YYYY/MM/DD HH:mm:ss').valueOf() < moment().endOf('week').add(-1, 'week').valueOf());
        let dataYesterWeek = {
            title: 'Tuần trước',
            data: weekYester
        }

        let month = data.filter(x => moment(x[fieldSort], 'YYYY/MM/DD HH:mm:ss').valueOf() > moment().startOf('month').valueOf() && moment(x[fieldSort], 'YYYY/MM/DD HH:mm:ss').valueOf() < moment().startOf('week').add(-1, 'week').valueOf());
        let dataMonth = {
            title: 'Tháng này',
            data: month
        }
        let monthYester = data.filter(x => moment(x[fieldSort], 'YYYY/MM/DD HH:mm:ss').valueOf() > moment().startOf('month').add(-1, 'month').valueOf() && moment(x[fieldSort], 'YYYY/MM/DD HH:mm:ss').valueOf() < moment().startOf('month').valueOf());
        let dataYesterMonth = {
            title: 'Tháng trước',
            data: monthYester
        }

        let all = data.filter(x => moment(x[fieldSort], 'YYYY/MM/DD HH:mm:ss').valueOf() < moment().add(-2, 'month').valueOf());
        let dataAll = {
            title: 'Tất cả',
            data: all
        }

        if (this.filter.sortType === '-') {
            this.dataGroup = [dataToday, dataYesterday, dataWeek, dataYesterWeek, dataMonth, dataYesterMonth, dataAll];
        } else {
            this.dataGroup = [dataToday, dataYesterday, dataWeek, dataYesterWeek, dataMonth, dataYesterMonth, dataAll].reverse();
        }
    }
}