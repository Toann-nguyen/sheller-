import { observer } from "mobx-react";
import { createContext, useContext, useEffect } from "react";
import { EventChatType, sChatSocketService } from "../../../based/services";
import { CHAT_STATE } from "../../../models";
import { useCoreStores } from "../../../stores";
import { ChatCreateSocketUseCase } from "../usecase/chat-usecase";


export const ChatContext = createContext<ChatContextType>({

})

export type ChatContextType = {

}

export function useChatContext(): ChatContextType {
    return useContext(ChatContext)
}

interface IProps {
    children: React.ReactNode;
    onEventListener: (data, type: EventChatType) => void;
}

export const ChatProvider = observer(({ children, onEventListener }: IProps) => {
    const { sessionStore, cacheStore } = useCoreStores();
    // const isCallCreate = useRef(false)
    useEffect(() => {
        if (sessionStore.session?.token) {
            if (sessionStore.schatURL && sessionStore.schatToken) {
                sChatSocketService.connect(sessionStore.schatURL!, sessionStore.schatToken!, onEventListener);
            } else {
                let uc = new ChatCreateSocketUseCase()
                uc.process().then((res) => {
                    if (res) {
                        sessionStore.schatURL = res.ws_url;
                        sessionStore.schatToken = res.token;
                        sChatSocketService.connect(res.ws_url, res.token, onEventListener);
                    }
                })
            }
        }
    }, [sessionStore.session?.token, sessionStore.schatURL]);

    useEffect(() => {
        if (sChatSocketService.state === CHAT_STATE.CONNECTED) {
            sChatSocketService.getAccount({
                sort: "created_at=DESC",
            }).then(res => {
                if (res.status) {
                    cacheStore.accountChat = res.data;
                }
            })
        }
    }, [sChatSocketService.state])

    // useEffect(() => {
    //     sChatSocketService.connect("https://schat.dev.ores.vn", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjbGllbnRfaWQiOiIyIiwiYXBwX2lkIjoxMjEyMjM3MDg4MjEyMjk0LCJpYXQiOjE2OTIxNzg4NzZ9.PbtPFEAuD2N3dxvALBR2YNYgu8XftZcyyzNo3C_8AsY", onEventListener);
    // })

    return <ChatContext.Provider value={{}}>
        {children}
    </ChatContext.Provider>
})