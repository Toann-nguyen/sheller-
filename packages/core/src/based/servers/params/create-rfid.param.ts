import { makeObservable, observable } from "mobx";
import { RFIDHistoryStatus, RFIDModel } from "../../../models";

export class CreateRFIDModel {
    @observable id?: string = undefined;
    @observable step?: AddRFIDStep = AddRFIDStep.ADD;
    @observable code?: string = undefined;
    @observable warehouse_id?: string = undefined;
    @observable warehouse_name?: string = undefined;
    @observable created_by_id?: string = undefined;
    @observable created_by_name?: string = undefined;
    @observable created_at?: string = undefined;
    @observable width?: string = "NA";
    @observable height?: string = "NA";
    @observable long?: string = "NA";
    @observable material?: RFIDMaterial = RFIDMaterial.PAPER;
    @observable tag_type?: RFIDTagType = RFIDTagType.UHF;
    @observable tag?: RFIDTag = RFIDTag.PASSIVE;
    @observable description?: string = undefined;
    @observable status?: RFIDHistoryStatus = RFIDHistoryStatus.STATUS_NEW;
    @observable dataTags: RFIDModel[] = [];
    @observable dataCheckTags: RFIDModel[] = [];
    @observable checkProcess?: boolean = false;
    @observable isScanning: boolean = false;
    @observable actionScan: ActionScanRFIDType = ActionScanRFIDType.NEW;
    @observable actionCheck: ActionCheckRFIDType = ActionCheckRFIDType.CHECK;
    @observable rfid_template_id?: string = undefined
    @observable rfid_template_name?: string = undefined
    @observable image_id?: string = undefined;

    @observable rfid_reader_id?: string = undefined;

    @observable responeData?: any = undefined;

    constructor() {
        makeObservable(this);
    }
}

export enum ActionScanRFIDType {
    NEW = "new",
    SCANNING = "scanning",
    PAUSE = "pause",
    STOP = "stop",
    SCANNED = "scanned",

}

export enum ActionCheckRFIDType {
    CHECK = "check",
    CHECKING = "checking",
    CHECKED = "checked",
    NEXT = "next",
}

export enum AddRFIDStatus {
    ADD = 1,
    CHECK = 2,
    SUCCESS = 3
}

export enum AddRFIDStep {
    ADD = 1,
    CHECK = 2,
    SUCCESS = 3
}

export enum RFIDMaterial {
    PET = 1,
    PAPER = 2,
    PVC = 3
}

export enum RFIDTagType {
    UHF = 1,
    HF = 2,
    LF = 3,
}

export enum RFIDTag {
    PASSIVE = 1,
    BATTERY = 2,
    SEMI = 3
}

export const dataRFIDMaterial = [
    {
        id: RFIDMaterial.PET,
        name: "PET"
    },
    {
        id: RFIDMaterial.PAPER,
        name: "DOC"
    },
    {
        id: RFIDMaterial.PVC,
        name: "PVC"
    }
]
export const dataRFIDTagType = [
    {
        id: RFIDTagType.UHF,
        name: "UHF (Ultra high Frequency 860MHz - 960MHz)"
    },
    {
        id: RFIDTagType.HF,
        name: "HF (High Frequency 13.56MHz)"
    },
    {
        id: RFIDTagType.LF,
        name: "LF (Low Frequency 125KHz - 134KHz)"
    }
]

export const dataRFIDTag = [
    {
        id: RFIDTag.PASSIVE,
        name: "Passive RFID tag"
    },
    {
        id: RFIDTag.BATTERY,
        name: "Battery- Assisted RFID tag"
    },
    {
        id: RFIDTag.SEMI,
        name: "Semi passive RFID tag"
    }
]