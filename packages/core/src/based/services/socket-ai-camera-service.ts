

import { isString } from "lodash";
import { makeObservable, observable } from "mobx";
import protobuf from 'protobufjs';
import { CHAT_STATE } from "../../models";
import { useCoreStores } from "../../stores";
let domainSocket = "";


class SocketAICameraService {
    @observable ws?: WebSocket = undefined;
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
        const root = await protobuf.load('/resource/message.proto');
        const uint8Array = new Uint8Array(await data.arrayBuffer());

        // Define message types
        const messageTypeMap: any = {
            WrapperMessage: root.lookupType('WrapperMessage'),
            FaceUnknown: root.lookupType('FaceUnknown'),
            FaceDetected: root.lookupType('FaceDetected'),
            RegisterFace: root.lookupType('RegisterFace')
        };

        // Decode the message
        let messageObject;
        let messageType: any;
        for (const entries of Object.entries(messageTypeMap)) {
            let typeName: any = entries[0];
            let MessageType: any = entries[1];
            try {
                messageObject = MessageType.decode(uint8Array);
                messageType = typeName;

                break;
            } catch (error) {
                console.error(`Error decoding ${typeName} Protobuf message:`, error);
            }
        }

        if (messageObject) {
            // Convert message to object
            const object = messageTypeMap[messageType].toObject(messageObject, {
                longs: String,
                enums: String,
                bytes: String,
                // see ConversionOptions
            });
            if (object && object.faceUnknown) {
                const { cameraAIStore } = useCoreStores();
                if (!cameraAIStore.unknownPeoples.find(x => x.unknownId === object.faceUnknown.unknownId))
                    cameraAIStore.unknownPeoples = [...cameraAIStore.unknownPeoples, object.faceUnknown]
            }
            if (object && object.faceDetected) {
                const { cameraAIStore } = useCoreStores();
                if (isString(object.faceDetected?.hash))
                    cameraAIStore.faceDetectedPeoples = [...cameraAIStore.faceDetectedPeoples, object.faceDetected?.hash];
                else
                    cameraAIStore.faceDetectedPeoples = [...cameraAIStore.faceDetectedPeoples, ...object.faceDetected?.hash];
            }

            console.log(`Message data (${messageType}):`, object);
        }
    }

    async connect(domain: string, onEventListener: (data) => void) {
        domainSocket = domain;
        this.count = this.count + 1;
        if (this.count > 1) return;
        console.log('Cameraai connect1111', domain)
        this.ws = new WebSocket(domain);

        console.log('Cameraai connecting')
        // Connection opened
        this.ws.addEventListener("open", () => {
            console.log("Connected to Server");
            // this.ws?.send("Hello Server!", param);
        });
        // Listen for messages
        this.ws.addEventListener("message", (event) => {
            this.receiveMessage(event.data)
            console.log("Message from server ", event.data);
        });
    }

    disconnect() {
        if (this.ws)
            this.ws?.close();
    }

    async updateHash(item, hash: string) {
        try {
            const root = await protobuf.load('/resource/message.proto');
            // var registerFaceMap = root.lookupType("RegisterFace");
            var payload = {
                featureMap: item.featureMap,
                hash: hash,
                unknownId: item.unknownId
            };
            // var errMsg = registerFaceMap.verify(payload);
            // if (errMsg)
            //     throw Error(errMsg);
            // var message = registerFaceMap.create(payload);
            // var buffer = registerFaceMap.encode(message).finish();

            var wrapperMessage = root.lookupType("WrapperMessage");
            var payload2 = {
                registerFace: payload
            };
            var errMsg2 = wrapperMessage.verify(payload2);
            if (errMsg2)
                throw Error(errMsg2);
            var message2 = wrapperMessage.create(payload2);
            var buffer2 = wrapperMessage.encode(message2).finish();

            console.log('send1', message2)
            this.ws?.send(buffer2);
            console.log('send2')
        } catch (error) {
            console.log('error', error)
        }
    }
}

export const socketAICameraService = new SocketAICameraService();