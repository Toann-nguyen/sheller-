import { Dropdown, Spin } from "antd";
import classNames from "classnames";
import { SHIPPING_PROCESSING_TYPE } from "core-model";
import { CheckSheetBillOfLadingsContextType, ListSTranportPackage, useCreateControllingBillsContext } from "core-modules";
import { BillOfLadingForControlModel } from "core-server";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import moment from "moment";
import { useContext, useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import InfiniteScroll from 'react-infinite-scroll-component';
import { Colors } from "web-assets";
import { IconBase } from "web-components";
// import "./modal-choice-quick-Orders/modal-choice-quick-Orders.css";
interface IProps {
    context: any
}
export const ToolbarSelectTranportOrder = observer(({ context }: IProps) => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: "fee_and_code_reconciliation" })
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState();
    const inputRef = useRef<any>();
    const divRef = useRef<HTMLDivElement>(null)
    const [closeModalQuick, onCloseModalQuick] = useState<boolean>(false)
    const { onSelectTransportOrder } = useContext(context) as CheckSheetBillOfLadingsContextType
    const { data } = useCreateControllingBillsContext()
    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const onSelectItem = (items: BillOfLadingForControlModel[]) => {
        onSelectTransportOrder(items)
        setActiveDropdonw(false);
    }


    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === 'F2') {
                onCloseModalQuick(true);
            }
            if (event.key === 'F1') {
                inputRef.current.focus();
                setActiveDropdonw(true);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        window.eventEmiter.on("add_Order", () => {
            inputRef.current.focus();
            setActiveDropdonw(true);
            divRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
        });
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.eventEmiter.off("add_Order", () => {
                inputRef.current.focus();
                setActiveDropdonw(true);
                divRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
            });
        };
    }, []);

    return <div
        ref={divRef}
        onClick={(e) => e.stopPropagation()} className="flex flex-row w-full justify-between px-3  bg-gray-50 pb-2 pt-1">
        <Dropdown
            overlayStyle={{ zIndex: 99999 }}
            placement='bottomLeft'
            trigger={['click']}
            dropdownRender={()=><SelectOrder
                keyword={keyword}
                onSelect={onSelectItem} />}
            open={isActiveDropdonw}
            onOpenChange={(value) => setActiveDropdonw(value)}
        >
            <div className={classNames("border-b-[1px] w-[500px] flex flex-row items-center space-x-2",
                { "border-gray-400": true },
            )}>
                <IconBase icon="search-outline" size={16} color={Colors.gray[400]} />
                <input
                    disabled={!(data.shipping_partner?.business_code)}
                    placeholder={t('search_order')!}
                    ref={inputRef}
                    onChange={(e) => {
                        onChangeKeyword(e.target.value);
                        e.stopPropagation();
                    }}
                    className={classNames("`focus:outline-none bg-transparent outline-none focus:ring-2 focus:ring-transparent text-black text-md h-6 w-full hover:none",
                    )}
                />
            </div>
        </Dropdown>
        <button
            onClick={() => onCloseModalQuick(true)}
        >
            <span className={classNames("text-lxs font-normal",
                { "text-blue-400": true },
            )}>{t('choice_quick')}</span>
        </button>
        {/* <Modal
            closable={false}
            open={closeModalQuick}
            footer={null}
            onCancel={() => {
                onCloseModalQuick(false);
            }}
            className='ant-Order-quick'
        >
            <ModalChoiceQuickOrders onCloseModal={(value) => onCloseModalQuick(value)} onSelect={onSelectItem} />
        </Modal> */}
    </div>
})

interface ISelectOrderProps {
    onSelect?: (item: BillOfLadingForControlModel[]) => void;
    keyword?: string;
}

const SelectOrder = observer(({ onSelect, keyword }: ISelectOrderProps) => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: "fee_and_code_reconciliation" })
    const { data } = useCreateControllingBillsContext()

    let provider = useMemo(() => {
        let p = new ListSTranportPackage();
        p.setFilter({
            pageSize: 5,
            is_skip_warehouse: 1,
            reference_exclude_export: 1,
            ship_vendor_code: data.shipping_partner ? data.shipping_partner.business_code : null,
            status: SHIPPING_PROCESSING_TYPE.CUSTOMER_RECEIVED
        })
        return p;
    }, [])

    useEffect(() => {
        provider.refreshData();
    }, [])

    useEffect(() => {
        provider.setFilter({
            query: keyword,
            is_skip_warehouse: 1,
            reference_exclude_export: 1,
            ship_vendor_code: data.shipping_partner ? data.shipping_partner.business_code : null,
            status: SHIPPING_PROCESSING_TYPE.CUSTOMER_RECEIVED
        })
        provider.refreshData()
    }, [keyword, data.shipping_partner])

    const onSelectItem = (item: BillOfLadingForControlModel) => {
        onSelect && onSelect([item])
    }

    return <div onClick={(e) => e.stopPropagation()} className="w-[700px] h-[300px] bg-white flex flex-col rounded-b  border shadow-lg shadow-cyan-500/50 ">
        {provider.data.length > 0 &&
            <div id="tranport-package-scroll" className="flex flex-col w-full overflow-y-auto">
                <InfiniteScroll
                    style={{ overflow: "hidden" }}
                    dataLength={provider.data.length} //This is important field to render the next data
                    next={() => {
                        provider.fetchMore()
                    }}
                    scrollThreshold={-50}
                    hasMore={provider.hasMore}
                    // refreshFunction={data_provider.refreshData}
                    loader={<div className="w-full items-center justify-center flex">
                        <Spin />
                    </div>}
                    scrollableTarget="tranport-package-scroll"
                >
                    {provider.data.map((item: BillOfLadingForControlModel, index) =>
                        <button
                            onClick={() => onSelectItem(item)}
                            key={index} className="text-ellipsis overflow-hidden w-full flex flex-row px-3 py-2 hover:bg-gray-100 space-x-1.5 border-b-[1px] border-gray-100">
                            <div className="flex flex-col w-1/3 text-left space-y-1">
                                <span className="text-lmd font-medium text-black">{item.transport_code}</span>
                                <span className="text-lxs text-gray-700">{t("created_at")}: {moment(item.created_at).format("hh:mm DD?MM?YY")}</span>
                            </div>
                            <div className="flex flex-col w-2/3  text-left space-y-1">
                                <span className="text-lmd font-medium text-black">{t("receive")}: {item.shipping_address?.name} - {item.shipping_address?.phone_number}</span>
                                <span className="text-lxs text-gray-700">{t("address")}: {item.shipping_address?.address} {item.shipping_address?.province} {item.shipping_address?.district} {item.shipping_address?.ward}</span>
                            </div>
                        </button>
                    )}
                </InfiniteScroll>
            </div>
        }
        {provider.data.length == 0 && <div className="w-full h-full items-center justify-center flex">
            <span>{t("data_not_found")}</span>
        </div>}
    </div>
})