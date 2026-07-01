import { Dropdown, Modal, Spin, Tooltip } from "antd";
import classNames from "classnames";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { ListProductVariantOnlyProvider } from "core-modules";
import { IProduct } from "core-server";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import InfiniteScroll from 'react-infinite-scroll-component';
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ModalChoiceQuickProducts } from "./modal-choice-quick-products/modal-choice-quick-products";
import "./modal-choice-quick-products/modal-choice-quick-products.css";
interface IProps {
    onSelect?: (item: IProduct[]) => void;
    isFirstSearch?: boolean;
    onBlur?: () => void;
    placeholder?: any;
}
export const SelectProductsWarehouseContainer = observer(({ onSelect, isFirstSearch, onBlur, placeholder }: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState();
    const [isActiveSearch, setActiveSearch] = useState(false)
    const inputRef = useRef<any>();

    useEffect(() => {
        if (isFirstSearch)
            setActiveSearch(isFirstSearch);
    }, [isFirstSearch])

    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const onBlurChange = () => {
        setTimeout(() => {
            setActiveSearch(false)
            setActiveDropdonw(false)
            onBlur && onBlur()
        }, 300)
    }

    return (
        <div className="relative w-full flex-col flex">
            <Dropdown
                overlayStyle={{ zIndex: 99999 }}
                placement='bottomLeft'
                trigger={['click']}
                dropdownRender={()=><SelectProduct
                    keyword={keyword}
                    onSelect={onSelect} />}
                open={isActiveDropdonw}
                onOpenChange={(value) => setActiveDropdonw(value)}
            >
                {!isActiveSearch ?
                    <button className="h-6 items-center flex" onClick={() => setActiveSearch(true)}>
                        <IconBase icon="add-outline" size={'12px'} color={Colors.blue[400]} />
                        <span className="text-blue-400 text-lxs">{t('add_product')}</span>
                    </button>
                    :
                    <input
                        autoFocus
                        placeholder={placeholder || t('choice') || ""}
                        ref={inputRef}
                        onBlur={onBlurChange}
                        onChange={(e) => {
                            onChangeKeyword(e.target.value)
                        }}
                        className={`focus:outline-none bg-transparent focus:ring-2 
                    focus:ring-transparent text-black text-md
                    border-b-[1px] border-gray-100
                    h-6 w-full hover:none`}
                        onFocus={() => {
                            setActiveDropdonw(true);
                        }}
                    />
                }
            </Dropdown>
        </div >
    );
})

interface ISelectProductProps {
    onSelect?: (item: IProduct[]) => void;
    keyword?: string;
}

const SelectProduct = observer(({ onSelect, keyword }: ISelectProductProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [closeModalQuick, onCloseModalQuick] = useState<boolean>(false)

    let provider = useMemo(() => {
        let p = new ListProductVariantOnlyProvider();
        p.pageSize = 5;
        return p;
    }, [])

    useEffect(() => {
        provider.refreshData();
    }, [])

    useEffect(() => {
        provider.setFilter({ query: keyword })
        provider.refreshData()
    }, [keyword])

    const onSelectItem = (item: IProduct) => {
        onSelect && onSelect([item])
    }

    return <div className="w-[700px] h-[300px] bg-white flex flex-col rounded-b  border shadow-lg shadow-cyan-500/50 ">
        <div id={"scrollableDiv1"} className="h-[260px] flex flex-col w-full overflow-y-auto">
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
                    scrollableTarget="scrollableDiv1"
                >
                    {provider.data.map((item, index) =>
                        <button
                            onClick={() => onSelectItem(item)}
                            key={index} className="text-ellipsis overflow-hidden w-full flex flex-row px-3 py-2 hover:bg-gray-100 space-x-1.5 border-b-[1px] border-gray-100">
                            <img src={item.logo} className="w-9 h-9" />
                            <div className="flex flex-col w-full text-left">
                                <Tooltip title={item.name} overlayClassName="text-xs">
                                    <span className="text-lmd font-medium text-black line-clamp-1">{item.name}</span>
                                </Tooltip>
                                <div>
                                    <span className="text-lxs">{item.sku}</span>
                                </div>
                                <div className="flex flex-row w-full">
                                    <div className="w-3/12">
                                        <span className="text-lxs">{t('barcode')}: {item.barcode}</span>
                                    </div>
                                    <div className="w-5/12">
                                        <span className="text-lxs">{t('desc_warehouse')}: {item.saleable_text}/{item.qty_text} | {t('saleable')}: {item.saleable_text}</span>
                                    </div>
                                    <div className="w-4/12 text-right">
                                        <span className="text-lxs">{t('price')}: {currencyFormat(item.price)} {CURRENCY_MONEY.VND}</span>
                                    </div>
                                </div>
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
        </div>
        <div className="w-full h-[40px] flex border-t-[1px] border-gray-100">
            <div className="w-[560px] flex items-center justify-center border-r-[1px] border-gray-200">
                <button className="flex flex-row items-center space-x-1">
                    <IconBase icon="add-outline" size={'12px'} color={Colors.blue[400]} />
                    <span className="text-lxs font-normal text-blue-400">{t('add_other_product')}</span>
                </button>
            </div>
            <div className="w-[140px]">
                <button className="w-full h-full flex items-center justify-center text-center"
                    onClick={() => onCloseModalQuick(true)}
                >
                    <span className="text-lxs font-normal text-blue-400">{t('choice_quick')}</span>
                </button>
            </div>
        </div>

        <Modal
            closable={false}
            open={closeModalQuick}
            footer={null}
            onCancel={() => {
                onCloseModalQuick(false);
            }}
            className='ant-product-quick'
        >
            <ModalChoiceQuickProducts onCloseModal={(value) => onCloseModalQuick(value)} onSelect={onSelect} />
        </Modal>
    </div>
})