import { server } from "./server";
const OresAPI = {
    getCompany: (code: string) => server.get('/api/company/' + code),
}
export { OresAPI };

