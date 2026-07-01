import { makeObservable, observable } from "mobx";
import moment from "moment";

class FilterImportContactReportType {
    @observable start?: string = moment().startOf('week').format('YYYY-MM-DD')
    @observable end?: string = moment().endOf('week').format('YYYY-MM-DD')
    // @observable start = moment().add('month', -3).startOf('month').format('DD-MM-YYYY');
    // @observable end = moment().endOf('month').format('DD-MM-YYYY');
    @observable userId?: number = undefined;
    @observable itemSelection: number = 1;
    constructor() {
        makeObservable(this);
    }
}

class DataReportImportContact {
    import_date!: string
    lead_import_count!: number
    lead_import_time!: number
    lead_duplication_count!: number
}

class DataReportContactChanel {
    channel!: string
    channel_count!: number
    percentage!: string
}

class DataMaketerProportion {
    marketer_name!: string
    marketer_count!: number
    percentage!: string
}

class DataLeadSourcePecentage {
    source_item!: string
    source_count!: number
    percentage!: string
}

export class DataImportContactReportModel {
    @observable dataImportContactAll: DataReportImportContact[] = []
    @observable dataLeadSourcePercentage: DataLeadSourcePecentage[] = []
    @observable dataContactChanelPercent: DataReportContactChanel[] = []
    @observable dataMaketerPerformancePercent: DataMaketerProportion[] = []
    @observable filter: FilterImportContactReportType = new FilterImportContactReportType();
    @observable dateTimeType: "day" | "month" | "year" = "day"
    constructor() {
        makeObservable(this);
    }

    get getMajoritySourceContactOccupyLargest(): DataLeadSourcePecentage[] {
        let data: DataLeadSourcePecentage[] = []

        if (this.dataLeadSourcePercentage.length < 4) {
            data = this.dataLeadSourcePercentage
        }

        if (this.dataLeadSourcePercentage.length > 4) {
            // Clone the array to avoid modifying the original array
            const clonedArr = [...this.dataLeadSourcePercentage];

            // Sort the array in descending order
            const sortedArr = clonedArr.sort((a, b) => b.source_count - a.source_count);

            // Extract the three largest elements
            const [first, second, third] = sortedArr.slice(0, 3);

            // the four element of aray
            let four = new DataLeadSourcePecentage()
            four.source_item = "other";
            four.source_count = sortedArr.slice(3).reduce((acc, cur) => acc += cur.source_count, 0);
            four.percentage = ""

            data = [first, second, third, four];
        }
        return data
    }

    get getChanelContactOccupylargest(): DataReportContactChanel[] {
        let data: DataReportContactChanel[] = []

        if (this.dataContactChanelPercent.length < 3) {
            data = this.dataContactChanelPercent
        }
        if (this.dataContactChanelPercent.length > 3) {
            // Clone the array to avoid modifying the original array
            const clonedArr = [...this.dataContactChanelPercent];

            // Sort the array in descending order
            const sortedArr = clonedArr.sort((a, b) => b.channel_count - a.channel_count);

            // Extract the three largest elements
            const [first, second] = sortedArr.slice(0, 2);

            // the third element of aray
            let third = new DataReportContactChanel()
            third.channel = "other";
            third.channel_count = sortedArr.slice(3).reduce((acc, cur) => acc += cur.channel_count, 0);
            third.percentage = ""

            data = [first, second, third];
        }
        return data
    }

    get getMarketerOccupyLargest(): DataMaketerProportion[] {
        let data: DataMaketerProportion[] = []

        if (this.dataMaketerPerformancePercent.length < 5) {
            data = this.dataMaketerPerformancePercent
        }
        if (this.dataMaketerPerformancePercent.length > 5) {
            // Clone the array to avoid modifying the original array
            const clonedArr = [...this.dataMaketerPerformancePercent];

            // Sort the array in descending order
            const sortedArr = clonedArr.sort((a, b) => b.marketer_count - a.marketer_count);

            // Extract the three largest elements
            const [first, second, thirt, four] = sortedArr.slice(0, 5);

            // the third element of aray
            let five = new DataMaketerProportion()
            five.marketer_name = "other";
            five.marketer_count = sortedArr.slice(3).reduce((acc, cur) => acc += cur.marketer_count, 0);
            five.percentage = ""

            data = [first, second, thirt, four, five];
        }
        return data
    }

    get getDataImportContactGroupByDatetime() {
        let data: DataReportImportContact[] = []
        data = this.aggregateDataImportContactByDatetime(this.dataImportContactAll, this.dateTimeType)
        return data
    }

    get getTotalImportTIme() {
        return this.getDataImportContactGroupByDatetime.reduce((acc, cur) => acc += cur.lead_import_time, 0)
    }

    get getTotalContactImport() {
        return this.getDataImportContactGroupByDatetime.reduce((acc, cur) => acc += cur.lead_import_count, 0)
    }

    get getTotalContacImportDuplication() {
        return this.getDataImportContactGroupByDatetime.reduce((acc, cur) => acc += cur.lead_duplication_count, 0)
    }

    aggregateDataImportContactByDatetime(data: DataReportImportContact[], type: "day" | "month" | "year"): DataReportImportContact[] {
        const aggregatedData: { [datetimeType: string]: DataReportImportContact } = {};
        data.forEach((item) => {
            let sliceDateTime: string = ""
            if (type === "day") {
                sliceDateTime = moment(item.import_date).format("DD/MM/YYYY"); // Extract YYYY-MM-DD from created_at
            }
            if (type === "month") {
                sliceDateTime = moment(item.import_date).format("YYYY/MM") // Extract YYYY-MM from created_at
            }
            if (type === "year") {
                sliceDateTime = moment(item.import_date).format("YYYY"); // Extract YYYY from created_at
            }
            if (!aggregatedData[sliceDateTime]) {
                aggregatedData[sliceDateTime] = {
                    import_date: sliceDateTime,
                    lead_import_count: item.lead_import_count,
                    lead_import_time: item.lead_import_time,
                    lead_duplication_count: item.lead_duplication_count,
                };
            } else {
                // Accumulate values
                aggregatedData[sliceDateTime].lead_import_count += item.lead_import_count;
                aggregatedData[sliceDateTime].lead_import_time += item.lead_import_time;
                aggregatedData[sliceDateTime].lead_duplication_count += item.lead_duplication_count;
            }
        });
        return Object.values(aggregatedData);
    }
}

