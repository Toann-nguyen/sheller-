import { vietqr_server } from "./vietqr.server";

const VietqrAPI = {
    getCompany: (code: string) => vietqr_server.get('/v2/business/' + code),
}
export { VietqrAPI };
