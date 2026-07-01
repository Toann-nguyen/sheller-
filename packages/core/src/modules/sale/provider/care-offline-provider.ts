import { makeAutoObservable, observable } from "mobx";
import moment from "moment";
import { CareDataModel, ContactAPI, TODO_CARE } from "../../../based/servers";

export class CareOfflineProvider {
    @observable step: number = 1;
    @observable timer: number = 0;
    @observable timerViewer: string = "00:00";
    @observable timeCare: moment.Moment = moment();
    @observable province?: any = undefined;
    @observable district?: any = undefined;
    @observable ward?: any = undefined;
    @observable address?: string = "";
    @observable purpose?: string = "";
    @observable coordinates?: {
        lat: number,
        lng: number
    } = undefined;
    @observable address_type?: number = 0; // địa điểm gặp
    @observable status?: number = 1; // trạng thái gặp 1 gặp đc, 0 không gặp đc
    @observable media: { id: number, type: string }[] = [];
    @observable content?: string = ""
    @observable todo?: TODO_CARE = {
        type: 1,
        title: 'Gọi lại',
        time: moment().add('hours', 2).format('YYYY-MM-DD HH:mm:ss')
    }
    @observable care_data?: CareDataModel = new CareDataModel();
    @observable meetup_id?: number = undefined;
    @observable lead_id?: number = undefined;
    @observable customer_id?: number = undefined;
    constructor() {
        makeAutoObservable(this, {}, { autoBind: true });
    }
    
    onSubmit = async () => {
      
        let param: any = {
            meetup_id: this.meetup_id,
            lead_id: this.lead_id,
            customer_id: this.customer_id,
            media: this.media,
            content: this.content,
            status: this.status,
            todo: this.todo
        }

        const res = await ContactAPI.updatMeetupCare(param)
        return res;
    }

}
