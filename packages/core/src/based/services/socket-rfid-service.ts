

import { makeObservable, observable } from "mobx";
import mqtt from "mqtt";
// import { Message } from 'paho-mqtt';
import { CHAT_STATE } from "../../models";
import { DeviceRFIDModel } from "../../models/device-rfid-model";
import { baseUrl } from "../servers";

class SocketRFIDService {
    @observable client?: mqtt.MqttClient = undefined;
    @observable count = 0;
    @observable state?: CHAT_STATE = undefined;
    constructor() {
        makeObservable(this);
    }

    onConnect = () => {
        console.log('Cameraai connected1111')
        this.state = CHAT_STATE.CONNECTED;
    }

    onDisconnect = () => {
        console.log('onDisconnectSCHAT')
        this.state = CHAT_STATE.DISCONNECT;
    }

    receiveMessage = async (data) => {

    }

    async getCaCert() {
        const response = await fetch(baseUrl + "/api/v1/resources/view/4146");
        return response.text();
    }

    async connect(param: DeviceRFIDModel, onEventListener: (type, data) => void) {
        console.log('param', param)
        // let caCert = await this.getCaCert();
        // console.log('caCert', caCert)
        this.client = mqtt.connect("wss://" + param.broker, {
            clientId: `mqttjs_${Math.random().toString(16).substr(2, 8)}`,
            clean: true,
            reconnectPeriod: 1000,
            connectTimeout: 300 * 1000,
        });
        // this.count = this.count + 1;
        // if (this.count > 1) return;
        this.client.on('connect', () => {
            console.log('connected');

            this.client?.subscribe('event/d', function (response) {
                console.log('event/d', response)
            })
            this.client?.subscribe('event/m', function (response) {
                console.log('event/m', response)
            })
            this.client?.subscribe('event/data', function (response) {
                console.log('event/data', response)
            })

            this.client?.subscribe('event/status', function (response) {
                console.log('event/status', response)
            })

            this.client?.subscribe('rfid/status', function (response) {
                console.log('rfid/status', response)
                onEventListener('rfid/status', response)
            })

            this.client?.subscribe('rfid/event', function (response) {
                console.log('rfid/event', response)
                onEventListener('rfid/event', response)
            })

            this.client?.on('message', (topic, message) => {
                onEventListener(topic, JSON.parse(message.toString()));
            });
        });
    }


    onStartScan = () => {
        console.log('this.client', this.client)
        if (this.client) {
            let message = {
                "command": "start",
                "command_id": "abcd1324",
                "payload": {}
            }
            this.client?.publish("rfid/control", JSON.stringify(message));

        } else {
            console.log('MQTT client is not connected');
        }
    };

    onStopScan = () => {
        if (this.client) {
            let message = {
                "command": "stop",
                "command_id": "abcd1324",
                "payload": {}
            }
            this.client?.publish("rfid/control", JSON.stringify(message));

        } else {
            console.log('MQTT client is not connected');
        }
    };

    disconnect() {
        this.client?.end()
    }

}

export const socketRFIDService = new SocketRFIDService();