import { Spin } from "antd";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import InfiniteScroll from "react-infinite-scroll-component";
import { useCustomerContext } from "src/context/chat/chat-customer-context";
import { FilterCustomer } from "src/modules/chat/components/chat/list-conversation/filter-customer";
import { ItemCustomer } from "src/modules/chat/components/chat/list-conversation/item-customer";
interface IProps {
    onNavigation?: (item) => void;
}
export const ListCustomer = observer(({ onNavigation }: IProps) => {
    const { data, fetchMore, hasMore } = useCustomerContext();
    const [t] = useTranslation("chat");
    return (
        <div className="w-full h-full flex flex-col overflow-hidden">
            <FilterCustomer />
            <div id={"scrollCustomerListChat"} className="w-full overflow-y-auto">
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
                        scrollableTarget="scrollCustomerListChat"
                    >
                        {data?.list.map((item, index) => (
                            <ItemCustomer item={item} key={item.id} onNavigation={onNavigation} />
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