

import { makeObservable, observable } from "mobx";
import { CALL_SOCKET_ENDPOINT } from "../configs/config-voip";
class CallSocketService {
    @observable ws?: WebSocket = undefined;
    @observable pingTimeout: any = undefined;
    constructor() {
        makeObservable(this);
    }

    connect(callId: string,
        account: string,
        domain: string,
        onCallStateChange,
        onCallSipMessage
    ) {
        const url = `${CALL_SOCKET_ENDPOINT}?type=call&call_id=${callId}&account=${account}&domain=${domain}`
        console.log('url', url)
        this.ws = new WebSocket(url)
        this.ws.onopen = () => {
            console.log('open111111')
        }
        this.ws.onclose = (ev) => {
            console.log('onclose111111', ev)
        }
        this.ws.onmessage = (ev) => {
            const msg = ev.data
            console.log('msg')
            try {
                const data = JSON.parse(msg)
                switch (data.event) {
                    case 'state-changed':
                        onCallStateChange(data.data)
                        if (data.state === 'terminated') {
                            this.disconnect();
                        }
                        break;
                    case 'sip-message':
                        onCallSipMessage(data.data)
                        break;
                    default:
                        break
                }
            } catch (e) {
                console.error(e)
            }
        }
        this.pingTimeout = setInterval(() => {
            this.ws?.send('ping')
        }, 40000)
    }

    disconnect() {
        if (this.ws)
            this.ws?.close();
        clearInterval(this.pingTimeout)
    }
}

export const callSocketService = new CallSocketService();