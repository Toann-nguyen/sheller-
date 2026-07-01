import { Dropdown, Spin } from "antd";
import classNames from "classnames";
import { REFERENCE_EXCULDE } from "core-model";
import { InventoryProductsContextType, ListOrderInventoryProvider } from "core-modules";
import { IOrder } from "core-server";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import moment from "moment";
import { useContext, useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import InfiniteScroll from 'react-infinite-scroll-component';
import { IconBase } from "web-components";

interface IProps {
    context: any
}
export const ToobarOrderSelect = observer(({ context }: IProps) => {
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: "create_inventory" })
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState();
    const inputRef = useRef<any>();
    const divRef = useRef<HTMLDivElement>(null)
    const [closeModalQuick, onCloseModalQuick] = useState<boolean>(false)
    const { addOrderItem } = useContext(context) as InventoryProductsContextType
    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const onSelectItem = (items: IOrder[]) => {
        addOrderItem(items);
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
        window.eventEmiter.on("add_product", () => {
            inputRef.current.focus();
            setActiveDropdonw(true);
            divRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
        });
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.eventEmiter.off("add_product", () => {
                inputRef.current.focus();
                setActiveDropdonw(true);
                divRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
            });
        };
    }, []);

    return <div
        ref={divRef}
        onClick={(e) => e.stopPropagation()} className="flex flex-row w-full justify-between px-3 bg-gray-50 pb-2">
        <Dropdown
            overlayStyle={{ zIndex: 99999 }}
            placement='bottomLeft'
            trigger={['click']}
            dropdownRender={()=><SelectProduct
                keyword={keyword}
                onSelect={onSelectItem} />}
            open={isActiveDropdonw}
            onOpenChange={(value) => setActiveDropdonw(value)}
        >
            <div className="border-b-[1px] w-[500px] border-gray-500 flex flex-row items-center space-x-2">
                <IconBase icon="search-outline" size={16} />
                <input
                    // autoFocus
                    placeholder={t('search_by_order_code')!}
                    ref={inputRef}
                    // onBlur={onBlurChange}
                    onChange={(e) => {
                        onChangeKeyword(e.target.value);
                        e.stopPropagation();
                    }}
                    className={`focus:outline-none bg-transparent focus:ring-2 
                    focus:ring-transparent text-black text-md
                    h-6 w-full hover:none`}
                // onFocus={() => {
                //     setActiveDropdonw(true);
                // }}
                />
            </div>
        </Dropdown>
        <button
            onClick={() => onCloseModalQuick(true)}
        >
            <span className="text-lxs font-normal text-blue-400 underline">{t('choice_quick')}</span>
        </button>
        {/* <Modal
            closable={false}
            open={closeModalQuick}
            footer={null}
            onCancel={() => {
                onCloseModalQuick(false);
            }}
            className='ant-product-quick'
        >
            <ModalChoiceQuickProducts onCloseModal={(value) => onCloseModalQuick(value)} onSelect={onSelectItem} />
        </Modal> */}
    </div>
})

interface ISelectProductProps {
    onSelect?: (item: IOrder[]) => void;
    keyword?: string;
}

const SelectProduct = observer(({ onSelect, keyword }: ISelectProductProps) => {
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: "create_inventory" })

    let provider = useMemo(() => {
        let p = new ListOrderInventoryProvider();
        p.setFilter({
            pageSize: 5,
            include: "sales_order_items",
            reference_exculde: REFERENCE_EXCULDE.REFERENCE_EXCULDE_CHECKING
        })
        return p;
    }, [])

    useEffect(() => {
        provider.refreshData();
    }, [])

    useEffect(() => {
        provider.setFilter({
            query: keyword,
            reference_exculde: REFERENCE_EXCULDE.REFERENCE_EXCULDE_CHECKING,
            include: "sales_order_items",
        })
        provider.refreshData()
    }, [keyword])

    const onSelectItem = (item: IOrder) => {
        onSelect && onSelect([item])
    }

    return <div onClick={(e) => e.stopPropagation()} className="w-[700px] h-[300px] bg-white flex flex-col rounded-b  border shadow-lg shadow-cyan-500/50 ">
        <div id={"order_select_scroll"} className="flex flex-col w-full overflow-y-auto">
            {provider.data.length > 0 &&
                <InfiniteScroll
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
                    scrollableTarget="order_select_scroll"
                >
                    {provider.data.map((item: IOrder, index) =>
                        <button
                            onClick={() => onSelectItem(item)}
                            key={index} className="text-ellipsis overflow-hidden w-full flex flex-row px-3 py-2 hover:bg-gray-100 space-x-1.5 border-b-[1px] border-gray-100">
                            <div className="flex flex-col w-1/3 text-left space-y-1">
                                <span className="text-lmd font-medium text-black">#{item.code}</span>
                                <span className="text-lxs text-gray-700">{t("date_create_at")}: {moment(item.created_at).format("hh:mm DD/MM/YYYY")}</span>
                            </div>
                            <div className="flex flex-col w-2/3  text-left space-y-1">
                                <span className="text-lmd font-medium text-black">{t("receive")}: {item.buyer_name} - {item.buyer_phone_number}</span>
                                <span className="text-lxs text-gray-700">{t("address")}: {item.buyer_address}</span>
                            </div>
                        </button>
                    )}
                </InfiniteScroll>
            }
            {provider.isFetchData &&
                <div className={classNames("w-full items-center justify-center flex ", { "h-[300px]": provider.data.length === 0 })}>
                    <Spin />
                </div>
            }
            {provider.data.length === 0 && !provider.isFetchData &&
                <div className="w-full items-center justify-center flex h-[300px]">
                    <span className="text-lmd font-medium text-gray-400">{t('data_not_found')}</span>
                </div>
            }
        </div>
    </div>
})