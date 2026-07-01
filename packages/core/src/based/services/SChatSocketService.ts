

import axios from "axios";
import { makeObservable, observable } from "mobx";
import { Socket, io } from "socket.io-client";
import { CHAT_STATE, ChatEventResponse, ChatFacebookPageZaloOAParam, ChatLoginParam, ChatUpdateAccountStatusParam, ConversationParamModel, DetailConversationParamModel, ParamSendMessageModel } from "../../models";

let domainSocket = "";
let tokenSocket = "";

export let SocketAPI = {
    uploadFile: (params) => multipartPost("/api/v1/files/upload", params)
}

const multipartPost = async (endpoint: string, params: any) => {
    try {
        const url = domainSocket + endpoint;
        let res = await axios({
            baseURL: url,
            method: 'POST',
            data: params,
            headers: {
                'Content-Type': 'multipart/form-data',
                'Authorization': `Bearer ${tokenSocket}`,
            },
        })
        console.log('ressss', res)
        return res.data;

        // const options = {
        //     method: 'POST',
        //     body: params,
        //     headers: {
        //         'Content-Type': 'multipart/form-data;',
        //         'Authorization': `Bearer ${tokenSocket}`,
        //     },
        // };
        // return fetch(url, options).then((result) => { return result.json() });
    } catch (e: any) {
        return undefined;
    }
}

export enum TypeAccountChat {
    Facebook = "facebook",
    Zalo = "zalo",
    Zalo_OA = "zalo_oa",
    Facebook_Page = "facebook_page"
}

export enum EventChatType {
    Message = "message",
    Conversation = "conversation",
    Login = "login",
    CheckTwoFactor = "checkTwoFactor",
    AccountStatus = "AccountStatus",
    Notification = "Notification",
    UNSEEN = "UNSEEN",
    UserActiveConversation = "UserActiveConversation",
    ReceiveComment = "ReceiveComment",
    ReceivePost = "ReceivePost",
}

export enum EventResponseLoginType {
    LoginRequestError = "REQUEST_ERROR",
    LoginInProcess = "LOGIN_INPROCESS",
    LoginSuccess = "LOGIN_SUCCESS",
    LoginCancelProcess = "LOGIN_CANCEL_PROCESS",
    LoginInvalidUsernamePassword = 'INVALID_USERNAME_PASSWORD',
    LoginTwoFactor = "LOGIN_TWO_FACTOR",
    LoginAcessCodeFalse = "ACCESS_CODE_FALSE",
    LoginAccountBlock = "ACCOUNT_IS_BLOCK",
    LoginDuplicateRequest = "DUPLYCATE_REQUEST_LOGIN",
    LoginQRCode = "LOGIN_QR_CODE"
}

class SChatSocketService {
    @observable ws?: Socket = undefined;
    @observable count = 0;
    @observable state?: CHAT_STATE = undefined;
    constructor() {
        makeObservable(this);
    }


    onConnect = () => {
        console.log('connected1111')
        setTimeout(() => {
            this.state = CHAT_STATE.CONNECTED;
        }, 1000)
    }

    onDisconnect = () => {
        console.log('onDisconnectSCHAT')
        this.state = CHAT_STATE.DISCONNECT;
    }

    receiveMessage = (data) => {
        console.log('receiveMessage', data)
    }

    connect(domain: string, token: string, onEventListener: (data, type: EventChatType) => void) {
        domainSocket = domain;
        tokenSocket = token;
        this.count = this.count + 1;
        if (this.count > 1) return;
        console.log('connect1111', domain)
        const url = `${domain}?token=${token}`
        console.log('url', url)
        this.ws = io(url, {
            transports: ['polling', 'websocket', 'flashsocket'],
        })
        // this.ws.connect();
        this.ws.on('connect', this.onConnect);
        this.ws.on('disconnect', this.onDisconnect);

        //chat
        this.ws.on("receive_message", (event) => onEventListener(event, EventChatType.Message))
        this.ws.on("receive_new_conversaion", (event) => onEventListener(event, EventChatType.Conversation))
        this.ws.on("receive_account_status", (event) => onEventListener(event, EventChatType.AccountStatus))
        this.ws.on("receive_notification_conversation_unseen_message", (event) => onEventListener(event, EventChatType.Notification))
        this.ws.on("receive_notification_client_active_conversation", (event) => onEventListener(event, EventChatType.UserActiveConversation))

        //
        //lgoin
        this.ws.on("receive_login_two_factor", (event) => onEventListener(event, EventChatType.CheckTwoFactor))
        this.ws.on("receive_login_status", (event) => onEventListener(event, EventChatType.Login))
        //

        //comment
        this.ws.on("receive_new_post_facebook_page", (event) => onEventListener(event, EventChatType.ReceivePost))
        this.ws.on("receive_new_comment_facebook_page", (event) => onEventListener(event, EventChatType.ReceiveComment))

    }

    disconnect() {
        if (this.ws)
            this.ws?.disconnect();
    }

    async getConversations(param: ConversationParamModel): Promise<ChatEventResponse> {
        if (this.state !== CHAT_STATE.CONNECTED) return Promise.resolve(new ChatEventResponse());
        return new Promise((resolve, reject) => {
            // console.log('getConversation', param)
            this.ws?.emit("get_conversations", param, (data) => {
                // console.log("get_conversations", data)
                resolve(data);
            });
        })
    }

    async getConversation({ conversation_id }): Promise<ChatEventResponse> {
        if (this.state !== CHAT_STATE.CONNECTED) return Promise.resolve(new ChatEventResponse());
        return new Promise((resolve, reject) => {
            // console.log('getConversation', param)
            this.ws?.emit("get_conversation", { conversation_id }, (data) => {
                // console.log("get_conversation", data)
                resolve(data);
            });
        })
    }

    async getDetailConversation(param: DetailConversationParamModel): Promise<ChatEventResponse> {
        if (this.state !== CHAT_STATE.CONNECTED) return Promise.resolve(new ChatEventResponse());
        return new Promise((resolve, reject) => {
            this.ws?.emit("get_message", param, (data) => {
                // console.log("get_message", data)
                resolve(data);
            });
        })
    }

    async getAccount(param): Promise<ChatEventResponse> {
        if (this.state !== CHAT_STATE.CONNECTED) return Promise.resolve(new ChatEventResponse());
        return new Promise((resolve, reject) => {
            this.ws?.emit("get_account", param, (data) => {
                // console.log("get_account", data)
                resolve(data);
            });
        })
    }

    async logoutAccount(param): Promise<ChatEventResponse> {
        if (this.state !== CHAT_STATE.CONNECTED) return Promise.resolve(new ChatEventResponse());
        return new Promise((resolve, reject) => {
            this.ws?.emit("logout_account", param, (data) => {
                // console.log("logout_account", data)
                resolve(data);
            });
        })
    }

    async removeAccount(param): Promise<ChatEventResponse> {
        if (this.state !== CHAT_STATE.CONNECTED) return Promise.resolve(new ChatEventResponse());
        return new Promise((resolve, reject) => {
            this.ws?.emit("delete_account", param, (data) => {
                // console.log("delete_account", data)
                resolve(data);
            });
        })
    }

    async sendMessage(param: ParamSendMessageModel): Promise<ChatEventResponse> {
        if (this.state !== CHAT_STATE.CONNECTED) return Promise.resolve(new ChatEventResponse());
        console.log('param', param)
        return new Promise((resolve, reject) => {
            this.ws?.emit("send_message", param, (data) => {
                // console.log("send_message", data)
                resolve(data);
            });
        })
    }

    async seedMessage({ conversation_id }): Promise<ChatEventResponse> {
        if (this.state !== CHAT_STATE.CONNECTED) return Promise.resolve(new ChatEventResponse());
        return new Promise((resolve, reject) => {
            this.ws?.emit("seen_message", { conversation_id }, (data) => {
                console.log("seen_message", data)
                resolve(data);
            });
        })
    }

    async exitConversation(): Promise<boolean> {
        if (this.state !== CHAT_STATE.CONNECTED) return Promise.resolve(false);
        return new Promise((resolve, reject) => {
            this.ws?.emit("exit_conversation", (data) => {
                // console.log("exit_conversation", data)
                resolve(true);
            });
        })
    }


    async login(param: ChatLoginParam): Promise<ChatEventResponse> {
        if (this.state !== CHAT_STATE.CONNECTED) return Promise.resolve(new ChatEventResponse());
        return new Promise((resolve, reject) => {
            this.ws?.emit("login_request", param, (data) => {
                // console.log("login_request", data)
                resolve(data);
            });
        })
    }

    async updateAccountStatus(param: ChatUpdateAccountStatusParam): Promise<ChatEventResponse> {
        if (this.state !== CHAT_STATE.CONNECTED) return Promise.resolve(new ChatEventResponse());
        return new Promise((resolve, reject) => {
            this.ws?.emit("set_account_status", param, (data) => {
                console.log("set_account_status", data)
                resolve(data);
            });
        })
    }

    async loginFacebookPage(param: ChatFacebookPageZaloOAParam): Promise<ChatEventResponse> {
        return new Promise((resolve, reject) => {
            this.ws?.emit("login_facebook_page", param, (data) => {
                console.log("login_facebook_page", data)
                resolve(data);
            });
        })
    }

    async loginZaloOA(param: ChatFacebookPageZaloOAParam): Promise<ChatEventResponse> {
        return new Promise((resolve, reject) => {
            this.ws?.emit("login_zalo_oa", param, (data) => {
                console.log("login_zalo_oa", data)
                resolve(data);
            });
        })
    }

    async confirmTwoFactor(param): Promise<ChatEventResponse> {
        return new Promise((resolve, reject) => {
            this.ws?.emit("send_access_code_login_fb", param, (data) => {
                console.log("send_access_code_login_fb", data)
                resolve(data);
            });
        })
    }

    async updateConversation(param): Promise<ChatEventResponse> {
        if (this.state !== CHAT_STATE.CONNECTED) return Promise.resolve(new ChatEventResponse());
        return new Promise((resolve, reject) => {
            let paramTemp = {
                ...param,
                // tags: JSON.stringify(param.tags),
            }
            console.log('paramTemp', paramTemp)
            this.ws?.emit("update_conversation", JSON.parse(JSON.stringify(paramTemp)), (data) => {
                console.log('update_conversation', data)
                resolve(data);
            });
        })
    }
    async uploadFile(param): Promise<ChatEventResponse> {
        return new Promise((resolve, reject) => {
            this.ws?.emit("update_conversation", param, (data) => {
                resolve(data);
            });
        })
    }

    async getPostsFacebook(param): Promise<ChatEventResponse> {
        return new Promise((resolve, reject) => {
            this.ws?.emit("get_posts_facebook_page", param, (data) => {
                resolve(data);
            });
        })
    }

    async getComment(param): Promise<ChatEventResponse> {
        return new Promise((resolve, reject) => {
            this.ws?.emit("get_comments_facebook_page", param, (data) => {
                resolve(data);
            });
        })
    }
    async sendComment(param): Promise<ChatEventResponse> {
        return new Promise((resolve, reject) => {
            this.ws?.emit("send_comment_facebook_page", param, (data) => {
                console.log("send_comment_facebook_page", data)
                resolve(data);
            });
        })
    }

    async hideComment(param): Promise<ChatEventResponse> {
        console.log("hideComment", param)
        return new Promise((resolve, reject) => {
            this.ws?.emit("hide_comment_facebook_page", param, (data) => {
                console.log("hide_comment_facebook_page", data)
                resolve(data);
            });
        })
    }

    async syncZalo(param): Promise<ChatEventResponse> {
        console.log("syncZalo", param)
        return new Promise((resolve, reject) => {
            this.ws?.emit("restore_message_zalo", param, (data) => {
                resolve(data);
            });
        })
    }
}

export const sChatSocketService = new SChatSocketService();