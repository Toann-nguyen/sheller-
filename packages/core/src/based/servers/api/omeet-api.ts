import { server } from "../base.server";

const OmeetAPI = {
    getConversation: () => server.get('/api/v1/conversations'),
    addConversation: ({ user_ids, name }: { user_ids: number[], name?: string }) => server.post('/api/v1/conversations', { user_ids, name }),
}
export { OmeetAPI };
