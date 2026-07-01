import { Dropdown, Spin } from "antd"
import { ListMeetupContextType } from "core-modules"
import { IOrder } from "core-server"
import { observer } from "mobx-react"
import moment from "moment"
import React, { useContext } from "react"
import { useTranslation } from "react-i18next"
import { ItemMeetup, ItemMeetupChild } from "src/modules/dashboard/components/dashboard-sale/item-meetup"
import { Colors } from "web-assets"
import { ButtonIcon, IconBase } from "web-components"


interface Iprops {
    context: any
}

export const ListScrollMeetup = observer(({ context }: Iprops) => {
    const [t, i18n, ready] = useTranslation('meet-up', { keyPrefix: 'list' });
    const { indexPage, pageSize, total, onNext, onPrev, setPageSize, onRefresh, data, loading } = useContext(
        context
    ) as ListMeetupContextType;


    let pageSizeTemp = pageSize * indexPage;
    if (pageSize * indexPage >= total) {
        pageSizeTemp = total;
    }
    let showIndexTemp = 1;
    if (indexPage > 1) {
        showIndexTemp = indexPage * pageSize - pageSize;
    }

    const dataWrapbyDate = React.useMemo(() => {
        const map = new Map<string, IOrder[]>();
        let dataTemp = data.filter(x => (moment(x.time_start).format('DD/MM/YYYY') === moment(x.time_end).format('DD/MM/YYYY')) && x.time_start);
        dataTemp.forEach(el => {
            const dateKey = moment(el.time_start).format('YYYY-MM-DD');
            if (map.has(dateKey)) {
                let dataItem = map.get(dateKey);
                dataItem?.push(el);
                map.set(dateKey, dataItem!);
            } else {
                map.set(dateKey, [el]);
            }
        });
        const array = Array.from(map, ([date, dataItem]) => ({ date, dataItem }));
        return array;
    }, [data]);


    const dataUndefind = React.useMemo(() => {
        let dataTemp = data.filter(x => (moment(x.time_start).format('DD/MM/YYYY') !== moment(x.time_end).format('DD/MM/YYYY')) || !x.time_start);
        return dataTemp;
    }, [data]);

    return (
        <div className="w-full h-full flex flex-col" style={{ minHeight: 0 }}>
            <div className='h-[32px] flex-none px-3 flex justify-between items-center bg-gray-50 border-b border-gray-100'>
                <div className='flex flex-row space-x-1'>
                    <span className='text-xs text-gray-700'>{t('show')}:</span>
                    <Dropdown
                        trigger={["click"]}
                        menu={{
                            items: [
                                { key: 10, label: '10' },
                                { key: 25, label: '25' },
                                { key: 50, label: '50' },
                                { key: 100, label: '100' },
                            ],
                            selectable: true,
                            selectedKeys: [pageSize.toString()],
                            onClick: (item) => {
                                setPageSize(Number(item.key));
                                onRefresh();
                            }
                        }}>
                        <button className='px-1 flex flex-row items-center'>
                            <span className='text-xs text-black'>{pageSize}</span>
                            <IconBase icon='arrowdown' size={12} />
                        </button>
                    </Dropdown>
                    <span className='text-xs text-gray-700'>{t("label")}</span>
                </div>
                {total > 0 && (
                    <div className='flex flex-row items-center'>
                        <span className='text-xs mr-2 text-gray-800'>
                            {showIndexTemp}-{pageSizeTemp} {t('of')} {total} {t("label")}
                        </span>
                        <ButtonIcon icon='arrowleft' onClick={onPrev} size='xs' className='bg-gray-50'
                            disabled={indexPage === 1}
                        />
                        <ButtonIcon icon='arrowright' onClick={onNext} size='xs' className='bg-gray-50'
                            disabled={pageSize * indexPage >= total}
                        />
                    </div>
                )}
            </div>
            <div className="overflow-y-auto w-full h-full flex flex-col">
                {dataUndefind.length > 0 &&
                    <>
                        <div className=" w-full p-3 bg-gray-100"> {t("undefined")}</div>
                        {dataUndefind.map((el, index) => <ItemMeetupChild el={el} key={index} />)}
                    </>
                }
                {!loading && dataWrapbyDate.length > 0 &&
                    <>
                        {dataWrapbyDate.map((item, index) => (<ItemMeetup key={index} item={item} />))}
                    </>
                }
                {!loading && dataWrapbyDate.length == 0 &&
                    <div className="flex flex-col w-full h-full items-center justify-center">
                        <IconBase icon="product-outline" color={Colors.gray[300]} size={100} />
                        <span className="text-gray-500 text-lg">{t("not_data")}</span>
                    </div>
                }
                {loading &&
                    <div className="w-full h-full flex justify-center items-center flex-col"
                        style={{ backgroundColor: "rgba(255,255,255,0.5)" }}>
                        <Spin />
                        <span>Loading...</span>
                    </div>
                }
            </div>
        </div>
    );
});
