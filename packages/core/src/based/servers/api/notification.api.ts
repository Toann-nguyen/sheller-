import { server } from "../base.server";

const NotificationAAPI = {
    getListNotification: (params?: any) => server.get("/api/v1/notifications", params),
    updateNotification: (params?: any) => server.post(`/api/v1/notifications`, params),
}

export { NotificationAAPI };

