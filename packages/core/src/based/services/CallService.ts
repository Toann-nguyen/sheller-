import { makeObservable, observable } from "mobx";
interface CallRef {
    onCall: (phone: string) => void;
    onHangup: () => void;
    initCall: () => Promise<void>;
    reject: () => void;
    answer: () => void;
}
class CallService {
    @observable callRef?: CallRef;

    constructor() {
        makeObservable(this);
    }

    setRef(ref) {
        this.callRef = ref;
    }

    async onCall(phone: string) {
        this.callRef?.onCall(phone)
    }

    async onHangup() {
        this.callRef?.onHangup()
    }

    async onInitConnect() {
        await this.callRef?.initCall()
    }

    async onReject() {
        this.callRef?.reject()
    }

    async onAnswer() {
        this.callRef?.answer()
    }
}

export const callService = new CallService();