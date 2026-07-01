
import { ReportAPI } from "../../../based/servers";

export class ChatReportUsecase {

    constructor(){}

    async fetchInternal(filter: any): Promise<{ count: number; offset: number; list: any; }> {
        const res = await ReportAPI.listChat()
        console.log("res", res);
        
        return {
            list: res.Data.data,
            count: res.Data.total,
            offset: 0
        }
    }
    

}