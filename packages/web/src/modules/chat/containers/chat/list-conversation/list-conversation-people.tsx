import { Spin } from "antd";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import InfiniteScroll from "react-infinite-scroll-component";
import { useConversationContext } from "src/context/chat/conversation-context";
import { FilterConversation } from "src/modules/chat/components/chat/list-conversation/filter-conversation";
import { ItemPeople } from "src/modules/chat/components/chat/list-conversation/item-people";
interface IProps {
    type: "contact" | "customer" | "new";
    onNavigation?: (item) => void
}
export const ListConversationPeople = observer(({ type, onNavigation }: IProps) => {
    const { data, fetchMore, hasMore } = useConversationContext();
    const [t] = useTranslation("chat");
    const { cacheStore } = useCoreStores();
    return (
        <div className="w-full h-full flex flex-col overflow-hidden">
            <FilterConversation />
            <div id={"scrollPeopleListChat"} className="w-full overflow-y-auto">
                {data?.list && data?.list?.length > 0 &&
                    <InfiniteScroll
                        dataLength={data!.list.length} //This is important field to render the next data
                        next={() => fetchMore()}
                        hasMore={hasMore()}
                        // refreshFunction={data_provider.refreshData}
                        // loader={null}
                        loader={data?.isLoading && <div className="w-full items-center justify-center flex">
                            <Spin />
                        </div>}
                        scrollableTarget="scrollPeopleListChat"
                    >
                        {data?.list.map((item, index) => (
                            <ItemPeople key={item.id} item={item} onNavigation={onNavigation} />
                        ))}
                    </InfiniteScroll>
                }
                {(!data?.list || data?.list.length === 0) &&
                    <div className="w-full h-full flex justify-center items-center">
                        <span>{t("data_not_found")}</span>
                    </div>
                }
            </div>
        </div>
    );
})