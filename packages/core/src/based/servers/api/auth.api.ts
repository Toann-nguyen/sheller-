import { server } from "../base.server"

const AuthAPI = {
    login: (params: object) => server.post('/api/v1/login', params),
}
export { AuthAPI }
