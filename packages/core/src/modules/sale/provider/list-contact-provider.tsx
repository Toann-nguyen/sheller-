import { observable } from "mobx";
import moment from "moment";
import { ListDataProvider2 } from "../../../based/providers/data-provider2";
import { ContactAPI } from "../../../based/servers";
import { ContactModel } from "../../../models";

export class ListContactProvider extends ListDataProvider2<any, any, any> {
    @observable productSelect: any[] = [];
    @observable startDate?: moment.Moment;
    @observable endDate?: moment.Moment;
    @observable date_filter_type?: 'created_at' | 'assign_date' | 'level_transition_date' | 'imported_at';
    @observable dataStatus?: any;
    constructor() {
        super();
    }

    async createInternal(c: any): Promise<any> {
    }

    async updateInternal(u: any): Promise<any> {
    }

    async deleteInternal(id: (string)[]): Promise<boolean> {
        return true;
    }
    async fetchDetail(id: string): Promise<ContactModel> {
        let res = await ContactAPI.detailContact(id);
        return res.Data.data;
    }


    async fetchInternal(filter: any, page: number, page_size: 15): Promise<{ count: number; offset: number; list: any; }> {
        const res = await ContactAPI.listContact({ page: page, page_size: page_size, ...filter })
        if (this.filter?.callback || this.filter?.advanceSort?.type === 'callback_at') {
            this.groupContactCallBack(res.Data.data)
        } else {
            this.groupContact(res.Data.data)
        }
        return {
            list: res.Data.data,
            count: res.Data.total,
            offset: 0
        }
    }

    groupContactCallBack(newData) {
        let data = [...this.data, ...newData]
        let prevDate = data.filter(x => x.callback_at === null || moment(x.callback_at).valueOf() < moment().add(-1, 'day').valueOf());
        let dataPrev = {
            title: 'Trước đó',
            data: prevDate
        }
        let yesterday = data.filter(x => moment(x.callback_at).format('DD/MM/YYYY') === moment().add(-1, 'day').format('DD/MM/YYYY'));
        let dataYesterday = {
            title: 'Hôm qua',
            data: yesterday
        }

        let today = data.filter(x => moment(x.callback_at).format('DD/MM/YYYY') === moment().format('DD/MM/YYYY'));
        let dataToday = {
            title: 'Hôm nay',
            data: today,
        }

        let tomorrow = data.filter(x => moment(x.callback_at).format('DD/MM/YYYY') === moment().add('day', 1).format('DD/MM/YYYY'));
        let dataTomorrow = {
            title: 'Ngày mai',
            data: tomorrow,
        }
        let week = data.filter(x => moment(x.callback_at).valueOf() > moment().add('day', 1).valueOf() && moment(x.callback_at).valueOf() < moment().endOf('week').valueOf());
        let dataWeek = {
            title: 'Tuần nay',
            data: week
        }

        let nextWeek = data.filter(x => moment(x.callback_at).valueOf() > moment().add('week', 1).startOf('week').valueOf() && moment(x.callback_at).valueOf() < moment().add('week', 1).endOf('week').valueOf());
        let dataNextWeek = {
            title: 'Tuần tới',
            data: nextWeek
        }
        let month = data.filter(x => moment(x.callback_at).valueOf() < moment().add('month', 1).endOf('month').valueOf() && moment(x.callback_at).valueOf() > moment().add('week', 1).endOf('week').valueOf());
        let dataMonth = {
            title: 'Tháng này',
            data: month
        }
        let nextMonth = data.filter(x => moment(x.callback_at).valueOf() > moment().add('month', 1).endOf('month').valueOf() && moment(x.callback_at).valueOf() < moment().add('week', 2).endOf('week').valueOf());
        let dataNextMonth = {
            title: 'Tháng tới',
            data: nextMonth
        }

        let all = data.filter(x => moment(x.callback_at).valueOf() > moment().add('week', 2).endOf('week').valueOf());
        let dataEndThen = {
            title: 'Tất cả',
            data: all
        }
        if (this.filter.sortType === '-') {
            this.dataGroup = [dataPrev, dataYesterday, dataToday, dataTomorrow, dataWeek, dataNextWeek, dataMonth, dataNextMonth, dataEndThen];
        } else {
            this.dataGroup = [dataPrev, dataYesterday, dataToday, dataTomorrow, dataWeek, dataNextWeek, dataMonth, dataNextMonth, dataEndThen].reverse();
        }

    }

    groupContact(newData) {
        let formatDate = 'YYYY-MM-DD HH:mm:ss'
        let data = [...this.data, ...newData]
        if (!this.filter?.advanceSort) return;
        let fieldSort = this.filter.advanceSort.type;
        console.log('fieldSort', fieldSort)
        let today = data.filter(x => moment(x[fieldSort]).format('DD/MM/YYYY') === moment().format('DD/MM/YYYY'));
        let dataToday = {
            title: 'Hôm nay',
            data: today,
        }

        let yesterday = data.filter(x => moment(x[fieldSort]).format('DD/MM/YYYY') === moment().add(-1, 'day').format('DD/MM/YYYY'));
        let dataYesterday = {
            title: 'Hôm qua',
            data: yesterday
        }

        let week = data.filter(x => moment(x[fieldSort]).valueOf() > moment().startOf('week').valueOf() && moment(x[fieldSort]).valueOf() < moment().add(-1, 'day').valueOf());
        let dataWeek = {
            title: 'Tuần nay',
            data: week
        }
        let weekYester = data.filter(x => moment(x[fieldSort]).valueOf() > moment().startOf('week').add(-1, 'week').valueOf() && moment(x[fieldSort]).valueOf() < moment().endOf('week').add(-1, 'week').valueOf());
        let dataYesterWeek = {
            title: 'Tuần trước',
            data: weekYester
        }

        let month = data.filter(x => moment(x[fieldSort]).valueOf() > moment().startOf('month').valueOf() && moment(x[fieldSort]).valueOf() < moment().startOf('week').add(-1, 'week').valueOf());
        let dataMonth = {
            title: 'Tháng này',
            data: month
        }

        let monthYester = data.filter(x => moment(x[fieldSort]).valueOf() > moment().add('month', -1).startOf('month').valueOf() && moment(x[fieldSort]).valueOf() < moment().startOf('month').valueOf());
        let dataYesterMonth = {
            title: 'Tháng trước',
            data: monthYester
        }

        let all = data.filter(x => moment(x[fieldSort]).valueOf() < moment().startOf('month').add(-1, 'month').valueOf());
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