import { MessageModel } from "core-model";
import { observer } from "mobx-react";
import { useRef } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import { PhotoProvider } from 'react-photo-view';
import 'react-photo-view/dist/react-photo-view.css';
import { ItemFriendMessage } from "./item-friend-message";
import { ItemMyMessage } from "./item-my-message";
interface IProps {
    data?: MessageModel[];
    conversation_id?: number;
}
export const DetailMessages = observer(({ data, conversation_id }: IProps) => {
    const chatContainerRef = useRef<any>(null)
    data = []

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
                        {data.map((item, index) => true ?
                            <ItemMyMessage key={item.id}  />
                            :
                            <ItemFriendMessage key={item.id}/>
                        )}
                    </InfiniteScroll>
                </div>
                {/* <TypingChatAction conversation_id={conversation_id} /> */}
            </div>
        </PhotoProvider>
    );
})