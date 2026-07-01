import { Dropdown, Modal, Spin } from "antd";
import classNames from "classnames";
import { currencyFormat } from "core-common";
import { ListProductProvider } from "core-modules";
import { BOOLEAN_ENUM, IProduct, IQuantityProduct } from "core-server";
import { useCoreStores } from "core-store";
import debounce from "debounce";
import { observer } from "mobx-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import InfiniteScroll from "react-infinite-scroll-component";
import { Colors } from "web-assets";
import { IconBase, ImageView } from "web-components";
import { ModalAddnewProduct } from "./modal-add-new-product/modal-add-new-product";

interface IProps {
}
export const AddProductPos = observer(({ }: IProps) => {
    const { t } = useTranslation("pos");
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [closeModal, onCloseModal] = useState(false);
    const [keyword, setKeyword] = useState();
    const inputRef = useRef<any>();
    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const onSelectItem = (items) => {
        window.eventEmiter.emit("addProductPOS", items)
        setActiveDropdonw(false);
    }

    useEffect(() => {
        const handleSearchProduct = () => {
            if (inputRef && inputRef.current) {
                inputRef.current.focus()
                setActiveDropdonw(true)
            }
        }

        window.eventEmiter.on("eventSearchProduct", handleSearchProduct);
        return () => {
            window.eventEmiter.off("eventSearchProduct", handleSearchProduct);
        };
    }, []);

    return <>
        <div className="pl-3">
            <Dropdown
                placement='bottomLeft'
                trigger={['click']}
                dropdownRender={()=><SelectProduct
                    key={Math.random()}
                    keyword={keyword}
                    onSelect={onSelectItem}
                    refreshData={isActiveDropdonw}
                />}
                open={isActiveDropdonw}
                onOpenChange={(value) => setActiveDropdonw(value)}
            >
                <div className="text-white px-3 py-4">
                    <div className=" w-80 border-b-[1px] border-b-white  border-gray-500 flex flex-row items-center space-x-2">
                        <IconBase icon="search-outline" size={16} color={Colors.white} />
                        <input
                            // autoFocus
                            placeholder={t('search')!}
                            ref={inputRef}
                            // onBlur={onBlurChange}
                            onChange={(e) => {
                                onChangeKeyword(e.target.value);
                                e.stopPropagation();
                            }}
                            className={`focus:outline-none bg-green-500 focus:ring-2 
                    focus:ring-transparent text-white text-md 
                     w-full hover:none`}
                        />
                    </div>
                </div>
            </Dropdown>
        </div>
        <Modal
            closable={false}
            open={closeModal}
            footer={null}
            onCancel={() => {
                onCloseModal(false);
            }}
            className='ant-add-new-product'

        >
            <ModalAddnewProduct onCloseModal={(value) => onCloseModal(value)} />
        </Modal>
    </>

})


interface ISelectProductProps {
    onSelect?: (item: IProduct[]) => void;
    keyword?: string;
    refreshData?: boolean;
}

const SelectProduct = observer(({ onSelect, keyword, refreshData }: ISelectProductProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const { cacheStore, sessionStore } = useCoreStores();

    let provider = useMemo(() => {
        let p = new ListProductProvider();
        p.pageSize = 15;
        p.setFilter({ has_price: BOOLEAN_ENUM.ENUM_TRUE, is_active: BOOLEAN_ENUM.ENUM_TRUE })
        return p;
    }, [])


    useEffect(() => {
        provider.setFilter({ ...provider.filter, query: keyword })
        provider.refreshData()
    }, [keyword])

    const onSelectItem = (item: IProduct) => {
        onSelect && onSelect([item])
    }

    const returnPrice = (item: IProduct) => {
        let groups = item.price_settings?.find(el => el.customer_group_id == 0)
        if (groups) {
            return currencyFormat(groups.price)
        }
        return ""
    }

    const returnQuantyAvalable = (item: IProduct) => {
        let availableSale: IQuantityProduct[] = []
        let listWarehouseAtPos = sessionStore.posAddress?.warehouse
        if (listWarehouseAtPos) {
            for (let i = 0; i < listWarehouseAtPos.length; i++) {
                let warehouse = listWarehouseAtPos[i]
                let qunatityData = item.qty?.find(x => x.warehouse_id == String(warehouse?.id))
                if (qunatityData) {
                    for (let i = 0; i < qunatityData.qty_detail.available.length; i++) {
                        let available = qunatityData.qty_detail.available[i]
                        if (availableSale.find(el => el.counting_unit_id == available.counting_unit_id)) {
                            let index = availableSale.findIndex(el => el.counting_unit_id == available.counting_unit_id)
                            availableSale[index].qty! += available.qty ? available.qty : 0
                        } else {
                            availableSale.push(available)
                        }
                    }
                }
            }
        }

        const listItemAtStoreByUnit = item.counting_units?.map(unit => {
            let itemUnit = {
                counting_unit_id: unit.id,
                counting_unit_name: unit.name,
                qty: 0
            }
            let hasAvvalable = availableSale.find(el => el.counting_unit_id == unit.id)
            if (hasAvvalable) {
                itemUnit.qty = hasAvvalable.qty ? hasAvvalable.qty : 0
            }
            return itemUnit
        })

        return (
            <>
                {listItemAtStoreByUnit?.map(el => (
                    <span className="text-md">{el.qty} {el.counting_unit_name}</span>
                ))}
            </>
        )
    }

    return <div onClick={(e) => e.stopPropagation()} className="w-[700px] h-[300px] bg-white flex flex-col rounded-b  border shadow-lg shadow-cyan-500/50 ">
        <div id={"scroll-select-product-pos"} className="flex flex-col w-full overflow-y-auto">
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
                        {/* <Spin /> */}
                    </div>}
                    scrollableTarget="scroll-select-product-pos"
                >
                    {provider.data.map((item: IProduct, index) =>
                        <div
                            onClick={() => onSelectItem(item)}
                            key={index} className="text-ellipsis overflow-hidden  items-center justify-between w-full flex px-3 py-2 hover:bg-gray-100 space-x-1.5 border-b border-gray-100">
                            <div className="flex space-x-2 flex-[2] items-center">
                                {item.image_ids && item.image_ids.length > 0 ?
                                    <ImageView id={item.image_ids[0]} className='object-contain aspect-[16/9] h-[60px] border' />
                                    :
                                    <img src={'/images/app/product-image-default.png'} className='aspect-[16/9] h-[60px] object-cover border' />
                                }
                                <div className="flex flex-col gap-1">
                                    <span className="text-lmd font-medium line-clamp-1">{item.name}</span>
                                    <span className="text-lmd block">SKU: {item.sku}</span>
                                    <div className="flex flex-row gap-2 flex-none">
                                        <IconBase icon="storehouse-outline" size={16} />
                                        <span className="text-md flex-none">{t("saleable")}</span>
                                        <div className="flex flex-row flex-wrap gap-2">
                                            {
                                                returnQuantyAvalable(item)
                                            }
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="fkex flex-col flex-[0.5] text-lmd">
                                <div className="text-right">
                                    <span className="w-full font-medium">{returnPrice(item)}</span>
                                </div>
                            </div>
                        </div>
                    )}
                </InfiniteScroll>
            }
            {provider.isFetchData &&
                <div className={classNames("w-full items-center justify-center flex ", { "h-[300px]": provider.data.length === 0 })}>
                    <Spin />
                </div>
            }
        </div>
    </div>
})