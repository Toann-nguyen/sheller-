import { makeObservable, observable } from "mobx";
import { ContactAPI, IParamSource } from "../../../based/servers";
import { useCoreStores } from "../../../stores";

export class CreateSourceProvider {
    @observable name?: string = "";
    @observable code?: string = "";
    @observable errName?: string = "";
    @observable errCode?: string = "";

    @observable description: string = "";
    constructor() {
        makeObservable(this)
    }

    onValidate() {
        let check = true;
        this.errCode = undefined;
        this.errName = undefined;
        if (!this.name) {
            this.errName = "error_enter_name";
            check = false;
        }
        if (!this.code) {
            this.errCode = "error_enter_code";
            check = false;
        }
        return check;
    }

    onSubmit = async () => {
        if (!this.onValidate())
            return undefined;
        let param: IParamSource = {
            name: this.name,
            code: this.code,
            description: this.description
        }
        const res = await ContactAPI.createSource(param)
        if (res.Status) {
            const { cacheStore } = useCoreStores();
            cacheStore.fetchInternalSource();
            return res;
        } else {
            return res;
        }
    }
}
