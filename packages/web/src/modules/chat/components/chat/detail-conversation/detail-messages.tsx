import { MessageModel } from "core-model";
import { observer } from "mobx-react";
import { useRef } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import { PhotoProvider } from 'react-photo-view';
import 'react-photo-view/dist/react-photo-view.css';
import { useMessageContext } from "src/context/chat/message-context";
import { ItemFriendMessage } from "./item-friend-message";
import { ItemMyMessage } from "./item-my-message";
import { TypingChatAction } from "./typing-chat-action";
interface IProps {
    data: MessageModel[];
    conversation_id: number;
}
export const DetailMessages = observer(({ data, conversation_id }: IProps) => {
    const chatContainerRef = useRef<any>(null)
    const { conversation, hasMore, fetchMore } = useMessageContext();
    // useEffect(() => {
    //     // Tự động cuộn đến cuối cùng của cuộc trò chuyện
    //     if (chatContainerRef.current && chatContainerRef.current?.scrollTop) {
    //         chatContainerRef.current.scrollTop = chatContainerRef.current?.scrollHeight
    //         setTimeout(() => {
    //             chatContainerRef.current.scrollTop = chatContainerRef.current?.scrollHeight;
    //         }, 500);
    //     }

    // }, [data?.length]);

    return (
        <PhotoProvider>
            <div className="flex flex-col h-full w-full overflow-hidden">
                <div ref={chatContainerRef} id="divScrollDetailMessage" className="w-full h-full flex flex-col overflow-y-auto pb-10 pt-3"

                    style={{
                        minHeight: '0',
                        overflow: 'auto',
                        display: 'flex',
                        flexDirection: 'column-reverse',
                    }}
                >
                    <InfiniteScroll
                        dataLength={data?.length} //This is important field to render the next data
                        next={() => { }}
                        hasMore={false}
                        refreshFunction={() => { }}
                        inverse={true}
                        loader={
                            <>
                                {/* <Spin />
                        <span>Loading ...</span> */}
                            </>
                        }
                        scrollableTarget="divScrollDetailMessage"
                    >
                        {data.map((item, index) => conversation?.sns_account_id === item?.from_sns_id ?
                            <ItemMyMessage key={item.id} item={item} prevItem={data[index - 1]} nextItem={data[index + 1]} />
                            :
                            <ItemFriendMessage key={item.id} item={item} prevItem={data[index - 1]} nextItem={data[index + 1]} />
                        )}
                    </InfiniteScroll>
                </div>
                <TypingChatAction conversation_id={conversation_id} />
            </div>
        </PhotoProvider>
    );
})