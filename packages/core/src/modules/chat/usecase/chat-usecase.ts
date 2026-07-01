import { ChatAPI } from "../../../based/servers";

export class ChatCreateSocketUseCase {
    constructor() {

    }
    process = async () => {
        let res = await ChatAPI.createSocket();
        if (res.Status) {
            return res.Data.data;
        } else {
            return undefined;
        }
    }
}



