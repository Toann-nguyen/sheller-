import { Spin } from "antd";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import InfiniteScroll from "react-infinite-scroll-component";
import { PhotoProvider, PhotoView } from "react-photo-view";
import 'react-photo-view/dist/react-photo-view.css';
import { useAttachmentsMedia, useVrmWsConnector } from "react-vrm-ws-connector";
interface IProps {
}


export const MediaFileConversation = observer(({ }: IProps) => {
    const [t] = useTranslation("chat");
    const { activeConversation } = useVrmWsConnector();
    const { attachments, total, fetchNextPage } = useAttachmentsMedia({ conversation: activeConversation });
    return (
        <ListMediaFileConversation attachments={attachments} total={total} fetchNextPage={fetchNextPage} />
    );
})

interface IListProps {
    attachments: Array<any>;
    total: number;
    fetchNextPage: () => void;
}

const ListMediaFileConversation = observer(({ attachments, total, fetchNextPage }: IListProps) => {
    const [t] = useTranslation("chat");
    return (
        <div id="divScrollPrivateMediaFile" className="w-[320px] h-full flex flex-col flex-none border-l overflow-y-auto" style={{ minHeight: 0 }}>
            <PhotoProvider>
                <InfiniteScroll
                    style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}
                    dataLength={attachments.length} //This is important field to render the next data
                    next={fetchNextPage}
                    hasMore={total > attachments.length}
                    refreshFunction={() => { }}
                    loader={
                        <>
                            <Spin />
                            {/* <span>Loading ...</span> */}
                        </>
                    }
                    scrollableTarget="divScrollPrivateMediaFile"
                >
                    <div className="grid grid-cols-3 gap-1 p-3">
                        {attachments && attachments.length > 0 ? (
                            attachments.map((attachment, index) =>
                                <PhotoView
                                    key={index}
                                    src={attachment?.url}
                                    width={500}
                                    height={500}
                                >
                                    <img key={index} src={attachment.url} className="aspect-square object-cover rounded" />
                                </PhotoView>
                            )) : (
                            <div className="h-[300px] w-full text-gray-500 flex justify-center items-center">
                                <span>{t("no_media")}</span>
                            </div>
                        )}
                    </div>

                </InfiniteScroll>
            </PhotoProvider >
        </div >
    );
})

