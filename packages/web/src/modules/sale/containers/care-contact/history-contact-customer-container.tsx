import { Spin } from "antd";
import { useContactDetailContext } from "core-modules";
import { CARE_FOR_TYPE } from "core-server";
import { observer } from 'mobx-react';
import { startTransition, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ItemTimeLineHistoryContactCustomer } from "../../components/detail-contact/item-history/item-time-line-history-contact-customer";

interface IProps {
  id?: any;
  care_for_type?: CARE_FOR_TYPE
}



export const HistoryContactCustomerContainer = observer(({ id }: IProps) => {
  const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
  const [tTime] = useTranslation('common', { keyPrefix: 'time' });
  const { activeIndex, providerHistory, listTimeLine, loadingHistory } = useContactDetailContext();
  const divRef = useRef<HTMLDivElement>(null)
  const [dataTimeLineFormat, setDataTimeLineFormat] = useState<any[]>([])

  const formatDataTimeLine = (data) => {
    const groupedData = data.reduce((acc, item) => {
      const existingYear = acc.find(group => group.year === item.year);
      if (existingYear) {
        existingYear.months.push(item.month);
      } else {
        acc.push({ year: item.year, months: [item.month], display: false });
      }
      return acc;
    }, []);

    // Sort by year in descending order
    groupedData.sort((a, b) => b.year - a.year);

    // Set the closest year to display true
    if (groupedData.length > 0) {
      groupedData[0].display = true;
    }

    return groupedData;
  };

  useEffect(() => {
    if (activeIndex === "4") {
      startTransition(() => {
        setTimeout(() => {
          divRef.current?.scrollIntoView({ block: 'start', behavior: 'smooth' });
        }, 200)
      })
    }
  }, [activeIndex])

  useEffect(() => {
    if (listTimeLine && listTimeLine.length > 0) {
      setDataTimeLineFormat(formatDataTimeLine(listTimeLine))
    }
  }, [id, listTimeLine, providerHistory])

  return (
    <div className="w-full" style={{ position: "relative" }} ref={divRef}>
      <div className="w-full h-[32px] flex flex-none items-center px-3 justify-between border-b border-gray-100">
        <div className="flex flex-row items-center space-x-2">
          <IconBase icon="history-outline" size={20} color={Colors.blue[600]} />
          <span className="text-llg font-medium text-blue-600 ">{t('history')} </span>
        </div>
      </div>
      <div id="table-select-availabel-data" className="w-full my-2.5 h-[600px] overflow-y-auto">
        {!loadingHistory && dataTimeLineFormat?.map((item, index) => {
          return (
            <ItemTimeLineHistoryContactCustomer
              item={item}
              index={index}
              key={index}
              length={dataTimeLineFormat.length}
              id={id}
              listTimeLine={listTimeLine}
            />
          )
        })}
        {loadingHistory && <div className="w-full flex justify-center items-center h-[200px]">
          <Spin />
        </div>}
        {!loadingHistory && dataTimeLineFormat.length === 0 && <div className="w-full flex justify-center items-center h-[200px]">
          {t('history_not_found')}
        </div>}
      </div>
    </div>
  );
})

