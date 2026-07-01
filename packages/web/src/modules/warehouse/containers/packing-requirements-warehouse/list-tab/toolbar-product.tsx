import { Dropdown, Modal, Spin, Tooltip } from "antd";
import classNames from "classnames";
import { ListProductVariantOnlyProvider, WarehousePackingReqProductsContextType, useCreatePackingWarehousesContext } from "core-modules";
import { IProduct } from "core-server";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useContext, useEffect, useMemo, useRef, useState } from "react";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";
import InfiniteScroll from 'react-infinite-scroll-component';
import { ModalChoiceQuickComboProducts } from "src/based/containers/modal-choice-quick-combo-products/modal-choice-quick-combo-products";
import { IconBase } from "web-components";
interface IProps {
    context: any
}
export const ToolbarProduct = observer(({ context }: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState();
    const inputRef = useRef<any>();
    const divRef = useRef<HTMLDivElement>(null)
    const [closeModalQuick, onCloseModalQuick] = useState<boolean>(false)
    const { addProducts } = useContext(context) as WarehousePackingReqProductsContextType;
    const { data, } = useCreatePackingWarehousesContext();
    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const onSelectItem = (items) => {
        addProducts(items);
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

        const handleClickAction = () => {
            if (inputRef && inputRef.current) {
                inputRef.current.focus();
            }
            setActiveDropdonw(true);
            divRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
        }

        window.addEventListener('keydown', handleKeyDown);
        window.eventEmiter.on("add_product", handleClickAction);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.eventEmiter.off("add_product", handleClickAction);
        };
    }, []);

    return <div
        ref={divRef}
        onClick={(e) => e.stopPropagation()} className="flex flex-row w-full justify-between px-3  bg-gray-50 pb-1">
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
                    placeholder={t('search_product_scan')!}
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
            <span className="text-lxs font-normal text-blue-400">{t('choice_quick')}</span>
        </button>
        <Modal
            closable={false}
            open={closeModalQuick}
            footer={null}
            onCancel={() => {
                onCloseModalQuick(false);
            }}
            className='ant-product-quick'
        >
            <ModalChoiceQuickComboProducts warehouse_id={data.warehouse?.id}
                onCloseModal={() => onCloseModalQuick(false)}
                type="group"
                onSelect={onSelectItem} />
        </Modal>
    </div>
})

interface ISelectProductProps {
    onSelect?: (item: IProduct[]) => void;
    keyword?: string;
}

const SelectProduct = observer(({ onSelect, keyword }: ISelectProductProps) => {
    const [t, i18n, ready] = useTranslation('common')
    let provider = useMemo(() => {
        let p = new ListProductVariantOnlyProvider();
        p.pageSize = 5;
        p.filter = { type: "group" }
        return p;
    }, [])

    useEffect(() => {
        provider.refreshData();
    }, [])

    useEffect(() => {
        provider.setFilter({ ...provider.filter, query: keyword })
        provider.refreshData()
    }, [keyword])

    const onSelectItem = (item: IProduct) => {
        onSelect && onSelect([item])
    }

    return <div onClick={(e) => e.stopPropagation()} className="w-[700px] h-[300px] bg-white flex flex-col rounded-b  border shadow-lg shadow-cyan-500/50 ">
        <div id={"scrollableComboToolbar"} className="flex flex-col w-full overflow-y-auto">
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
                    scrollableTarget="scrollableComboToolbar"
                >
                    {provider.data.map((item, index) =>
                        <div
                            onClick={() => onSelectItem(item)}
                            key={index} className="text-ellipsis overflow-hidden justify-between w-full flex px-3 py-2 hover:bg-gray-100 space-x-1.5 border-b border-gray-100">
                            <div className="flex space-x-2 items-center">
                                <img src={item.logo} className="w-20 h-12 object-cover" />
                                <div>
                                    <Tooltip title={item.name} overlayClassName="text-xs">
                                        <span className="text-lmd font-medium text-black line-clamp-1">{item.name}</span>
                                    </Tooltip>
                                    <span className="text-lxs block">SKU: {item.sku}</span>
                                </div>

                            </div>
                            {item.barcode &&
                                <Barcode value={item.barcode} width={1} height={30} fontSize={10} />
                            }
                        </div>
                    )}
                </InfiniteScroll>
            }
            {provider.isFetchData &&
                <div className={classNames("w-full items-center justify-center flex ", { "h-[300px]": provider.data.length === 0 })}>
                    <Spin />
                </div>
            }
            {!provider.isFetchData && provider.data.length == 0 &&
                <div className={classNames("w-full items-center justify-center flex ", { "h-[300px]": provider.data.length === 0 })}>
                    {t("data_not_found")}
                </div>
            }
        </div>
    </div>
})