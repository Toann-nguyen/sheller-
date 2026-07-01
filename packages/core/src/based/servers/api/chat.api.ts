
import { server } from "../base.server";
import { hresServer } from "../hres.server";
import { schatServer } from '../schat.server';


export const ChatAPI = {
    createSocket: () => server.post("/api/v1/chats/sockets", {}),

    // frined queue 
    getFriendQueueList: (params) => schatServer.get("/api/v1/clients/friend-request", params),
    getSumariesFriendQueueList: () => schatServer.get("/api/v1/clients/count-queue-friend", {}),

    // profile OA
    createNewProfileOA: (param?: any) => hresServer.multipartost("/api/document/request-auth-oa-account", param),
    getDetailProFileOA: (id?: any) => hresServer.get(`/api/document/auth-oa-account/${id}`),
    updateProfileOA: (id, param?: any) => hresServer.multipartost(`/api/document/request-auth-oa-account/${id}`, param),
    getListProfileOA: (param?: any) => hresServer.get("/api/document/auth-oa-account", param),

    //message template oA
    createNewMessageTemplateOA: (param?: any) => hresServer.post("/api/document/request-auth-oa-template", param),
    getDetailMessageTemplateOA: (id?: any) => hresServer.get(`/api/document/auth-oa-template/${id}`),
    updateMessageTemplateOA: (id, param?: any) => hresServer.put(`/api/document/request-auth-oa-template/${id}`, param),
    getListMessageTemplateOA: (param?: any) => hresServer.get("/api/document/auth-oa-template", param),

    getConversationWithPhone: ({ lead_id, phone_number }: { lead_id: number, phone_number: string }) => server.get(`/api/v1/chats/conversation?lead_id=${lead_id}&phone_number=${phone_number}`),
}
