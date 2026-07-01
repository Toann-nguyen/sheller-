import { Spin } from "antd";
import classNames from "classnames";
import { useContactDetailContext } from "core-modules";
import { CARE_FOR_TYPE, CARE_TYPE, ICare } from "core-server";
import { observer } from "mobx-react";
import moment, { Moment } from "moment";
import { useEffect, useRef, useState } from "react";
import { ItemCrudHistoryContact } from "src/modules/sale/components/detail-contact/item-history/item-crud-history-contact";
import { ItemCallHistoryContact } from "./item-call-history-contact";
import { ItemMailHistoryContact } from "./item-mail-history-contact";
import { ItemOfflineHistoryContact } from "./item-offline-history-contact";
import { ItemSellProductHistoryContact } from "./item-sell-product-history-contact";
import { ItemSocialHistoryContact } from "./item-social-history-contact";

interface IProps {
  item?: any;
  index?: number;
  length?: number;
  id?: number;
  listTimeLine?: any;
}
export const ItemTimeLineHistoryContactCustomer = observer(({ item, index, length, id, listTimeLine }: IProps) => {
  const [showMonth, setShowMonth] = useState(false);

  return (
    <div className="w-full px-3">
      <div className={classNames("flex flex-row gap-3 text-gray-700",
        { "hidden": index === 0 }
      )}>
        <div className="flex flex-col flex-none items-center">
          <div className="w-6 h-5 flex items-center justify-center flex-none">
            <div className="h-3 w-3 flex-none rounded-full bg-gray-500"></div>
          </div>
          <div className={classNames("h-full border-r border-gray-200",
            { "invisible": (index ?? 0) + 1 === length && !showMonth },
            { "visible": showMonth }
          )}></div>
        </div>
        <div className={classNames("w-full pb-3 text-md text-blue-600 font-medium")}>
          <button onClick={() => setShowMonth(!showMonth)}>Năm {item?.year}</button>
        </div>
      </div>
      {(item?.display || showMonth) &&
        <ItemTimeLineMonthHistoryContactCustomer
          item={item} id={id}
          listTimeLine={listTimeLine}
        />}
    </div>
  );
}
)
interface IProps2 {
  item?: any;
  id?: number;
  listTimeLine?: any;
}


const ItemTimeLineMonthHistoryContactCustomer = observer(({ item, id, listTimeLine }: IProps2) => {
  const [visibleMonths, setVisibleMonths] = useState<{ [key: string]: boolean }>({});
  const [dataHistory, setDataHistory] = useState<{ [key: string]: ICare[] }>({});
  const [fetching, setFetching] = useState<{ [key: string]: boolean }>({});
  const [page, setPage] = useState<{ [key: string]: number }>({});
  const { providerHistory, activeIndex, detail, type } = useContactDetailContext();
  const PAGE_SIZE = 35;
  const userColorsRef = useRef<{ [key: string]: string }>({});

  useEffect(() => {
    if (listTimeLine && listTimeLine.length > 0 && detail?.id) {
      const firstMonth = listTimeLine[0]?.month;
      const firstYear = listTimeLine[0]?.year;
      if (firstMonth && firstYear) {
        onClickGetData(firstMonth, firstYear);
      }
    }
  }, [detail?.id, listTimeLine]);

  const renderCareForType = () => {
    if (type === "CUSTOMER") {
      return CARE_FOR_TYPE.CUSTOMER
    }
    if (type === "CONTACT") {
      return CARE_FOR_TYPE.LEAD
    }
    return CARE_FOR_TYPE.LEAD
  }

  const onClickGetData = async (month: number, year: number, isLoadMore = false) => {
    const key = `${month}/${year}`;

    if (!providerHistory) {
      console.error("providerHistory is undefined");
      return;
    }

    if (fetching[key]) {
      return;
    }

    setFetching((prev) => ({
      ...prev,
      [key]: true,
    }));

    const currentPage = isLoadMore ? (page[key] || 1) : 1;
    try {
      providerHistory.setFilter({
        ...providerHistory.filter,
        object_id: detail?.id,
        month: month,
        year: year,
        care_for_type: renderCareForType(),
        created_at: "DESC",
        page_size: PAGE_SIZE,
        page: currentPage,
      });

      await providerHistory.refreshData();

      const providerHistoryData = await providerHistory.data;

      const fetchedData = [...providerHistoryData];

      setDataHistory((prev) => ({
        ...prev,
        [key]: isLoadMore ? [...(prev[key] || []), ...fetchedData] : fetchedData,
      }));

      setPage((prev) => ({
        ...prev,
        [key]: currentPage + 1,
      }));
      setFetching((prev) => ({
        ...prev,
        [key]: false,
      }));
    } catch (error) {
      console.error(`Error fetching data for month ${month} and year ${year}:`, error);
    } finally {

    }
  };

  const renderItem = (item, index, lastItemDate) => {
    const itemDateString = moment(item.created_at).format("DD/MM/YYYY");
    const showDate = !lastItemDate || (itemDateString !== moment(lastItemDate).format("DD/MM/YYYY"));

    return (
      <div key={index}>
        {showDate && (
          <div className="text-gray-900 text-md font-medium mb-2 sticky top-0 bg-white">
            {itemDateString}
          </div>
        )}
        {renderItemContent(item, index)}
      </div>
    );
  };

  const renderItemContent = (item, index) => {
    switch (item.care_type_id) {
      case CARE_TYPE.CALL:
        return <ItemCallHistoryContact item={item} key={index} />;
      case CARE_TYPE.CALL_ZALO:
      case CARE_TYPE.CALL_LINE:
      case CARE_TYPE.CALL_MESSENGER:
      case CARE_TYPE.CALL_OTHER_METHOD:
        return <ItemSocialHistoryContact item={item} key={index} />;
      case CARE_TYPE.SEND_EMAIL:
        return <ItemMailHistoryContact item={item} key={index} />;
      case CARE_TYPE.SEND_SMS:
        return <ItemCallHistoryContact item={item} key={index} />;
      case CARE_TYPE.CHAT_ZALO_PAGE:
      case CARE_TYPE.CHAT_ZALO_PERSONAL:
        return <ItemCallHistoryContact item={item} key={index} />;
      case CARE_TYPE.CHAT_MESSENGER_PAGE:
      case CARE_TYPE.CHAT_MESSENGER_PERSONAL:
        return <ItemCallHistoryContact item={item} key={index} />;
      case CARE_TYPE.SELL_PRODUCT:
        return <ItemSellProductHistoryContact item={item} key={index} />;
      case CARE_TYPE.BILL_CREATE:
      case CARE_TYPE.BILL_CONFIRMATION:
      case CARE_TYPE.BILL_PAID:
        return <ItemCallHistoryContact item={item} key={index} />;
      case CARE_TYPE.TEST_CANCELED:
      case CARE_TYPE.TEST_BOOKED:
      case CARE_TYPE.TEST_HAS_RESULT:
        return <ItemCallHistoryContact item={item} key={index} />;
      case CARE_TYPE.CARE_OFFLINE:
        return <ItemOfflineHistoryContact item={item} key={index} />;
      case CARE_TYPE.CARE_TYPE_LEAD_PROFILE:
      case CARE_TYPE.CARE_TYPE_LEAD_ADDRESS:
      case CARE_TYPE.CARE_TYPE_LEAD_JOB:
      case CARE_TYPE.CARE_TYPE_LEAD_FAMILY_FRIEND:
        return <ItemCrudHistoryContact item={item} key={index} />
      default:
        return <ItemCallHistoryContact item={item} key={index} />;
    }
  };

  return (
    <>
      {item?.months?.map((month: any, index2: number) => {
        const key = `${month}/${item?.year}`;
        const isFetching = fetching[key];
        const dataMonth = dataHistory[key];
        let lastItemDate: Moment | null = null;

        return (
          <div className="w-full" key={month}>
            <div className={classNames("flex flex-row gap-3 text-gray-700"
            )}>
              <div className="flex flex-col flex-none items-center">
                <div className="w-6 h-5 flex items-center justify-center flex-none">
                  <div className="h-3 w-3 flex-none rounded-full bg-gray-500"></div>
                </div>
                <div className={classNames("h-full border-r border-gray-200",
                  { "invisible": (index2 ?? 0) + 1 === item?.months?.length }
                )}></div>
              </div>
              <div className="w-full pb-3 text-md font-medium text-blue-600">
                <button onClick={() => onClickGetData(month, item?.year)}>Tháng {month}</button>
              </div>
            </div>
            <>
              {dataMonth ? (
                <>
                  {dataMonth?.map((item, idx) => {
                    const itemDate = moment(item.created_at);
                    const renderedItem = renderItem(item, idx, lastItemDate);
                    lastItemDate = itemDate;
                    return renderedItem;
                  })}
                  {dataMonth?.length >= (page[key] - 1) * PAGE_SIZE && (
                    <div className="w-full flex justify-center mt-3 mb-3">
                      <button
                        onClick={() => onClickGetData(month, item?.year, true)}
                        className="text-blue-600 hover:underline"
                        disabled={isFetching}
                      >
                        {isFetching ? 'Đang tải...' : 'Tải thêm'}
                      </button>
                    </div>
                  )}
                </>
              ) : isFetching && (
                <div className="h-[150px] w-full flex items-center justify-center">
                  <Spin />
                </div>
              )}
            </>
          </div>
        );
      })}
    </>
  );
});
