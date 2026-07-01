import { Spin } from "antd";
import { sizeTuple } from "core-common";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import InfiniteScroll from "react-infinite-scroll-component";
import { useAttachmentsFiles, useVrmWsConnector } from "react-vrm-ws-connector";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
interface IProps {
}
export const FileConversation = observer(({ }: IProps) => {
    const [t] = useTranslation("chat");
    const { activeConversation } = useVrmWsConnector();
    const { attachments, fetchNextPage, total } = useAttachmentsFiles({ conversation: activeConversation });
    return (
        <ListMediaFileConversation attachments={attachments} fetchNextPage={fetchNextPage} total={total} />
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
        <div id="divScrollPrivateFile" className="w-[320px] h-full flex flex-col flex-none border-l overflow-y-auto" style={{ minHeight: 0 }}>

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
                scrollableTarget="divScrollPrivateFile"
            >
                {attachments && attachments.length > 0 ? (
                    attachments.map((attachment, index) =>
                        <div key={index} className="flex flex-row border-b items-center">
                            <div className="w-[58px] h-[58px] flex justify-center items-center">
                                <div className="w-8 h-8 flex-none rounded-full flex justify-center items-center bg-gray-50">
                                    <IconBase icon="file" size={20} color={Colors.gray[300]} />
                                </div>
                            </div>
                            <div className="flex flex-col space-y-1">
                                <span className="font-medium text-gray-700 line-clamp-1">{attachment.name}</span>
                                <span className="text-gray-500 text-lxs">{sizeTuple(attachment.sizeByte)}</span>
                            </div>
                        </div>
                    )) : (
                    <div className="h-[300px] w-full text-gray-500 flex justify-center items-center">
                        <span>{t("no_attachments")}</span>
                    </div>
                )}
            </InfiniteScroll>
        </div >
    );
})

