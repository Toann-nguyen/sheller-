import { vietqr_server } from "../vietqr.server";
const VietqrAPI = {
    getCompany: (code) => vietqr_server.get('/v2/business/' + code),
    getBanks: () => vietqr_server.get('/v2/banks')
}
export { VietqrAPI };

