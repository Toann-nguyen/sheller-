import { server } from "../base.server";

const CallAPI = {
    startCall: (params: object) => server.post('/api/v1/voip/calls', params),
    callerPhone: () => server.get('/api/v1/call-center/myextensions'),
    getRecord: (callId, from_extension_id) => server.get(`/api/v1/voip/recordV2?call_id=${callId}&from_extension_id=${from_extension_id}`),

}
export { CallAPI };
