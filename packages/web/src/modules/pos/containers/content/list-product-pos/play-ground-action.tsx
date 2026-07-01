import { Dropdown, MenuProps, Modal } from "antd"
import classNames from "classnames"
import { usePOSOrderContext, usePosProductListingsContext } from "core-modules"
import { CategoryInfo, ItemMenuCategory } from 'core-server'
import { useCoreStores } from 'core-store'
import { debounce } from 'debounce'
import { observer } from 'mobx-react'
import { useEffect, useRef, useState } from "react"
import { useTranslation } from 'react-i18next'
import { Colors } from "web-assets"
import { ButtonIcon, CollapseExtend, IconBase } from "web-components"
import { CategoriesContainer } from "./categories-container"
import { ListProductSelection } from "./list-product-selection"
import { SwiperProductCategories } from './swipper/swiper-style-wrapper'
const { confirm } = Modal;

export const PlaygroundAction = observer(() => {
    const { onPrev, onNext, indexPage, pageSize, total, isGrid,
        priceTarget, setPriceTarget, setGrid, filter, onRefresh, setCategorySelect, categorySelect } = usePosProductListingsContext()
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const { t, } = useTranslation("pos");
    const { data } = usePOSOrderContext();
    const [openModalInfoCustomer, setOpenModalInfoCustomer] = useState<boolean>(false);
    const shortcutRef = useRef<any>(null);
    const [type, setType] = useState<"quick" | "product">("product");
    const { cacheStore } = useCoreStores()
    const [isShowCateGories, setShowCategories] = useState<boolean>(false)
    const [listCategory, setLisCategory] = useState<ItemMenuCategory[]>([])
    const [categorSelected, setCategorSelected] = useState<CategoryInfo>()

    const handleCategoriesSelect = (categories: ItemMenuCategory[]) => {
        const item = categories[categories.length - 1]
        filter.category_ids = item?.id;
        setCategorySelect(item)
        onRefresh()
    }

    const handleCateGoryFilter = (item?: CategoryInfo) => {
        filter.category_ids = item?.id;
        setCategorySelect(item)
        if (!item) {
            setLisCategory([])
            onRefresh()
            return
        } else {
            let rootMenu = {
                parentId: 0,
                activeId: item?.id,
            }
            let activeMenu = {
                parentId: item?.id,
                activeId: undefined,
            }
            setLisCategory([rootMenu, activeMenu])
            onRefresh()
        }
    }

    let pageSizeTemp = pageSize * indexPage;
    if (pageSize * indexPage >= total) {
        pageSizeTemp = total;
    }
    let showIndexTemp = 1;
    if (indexPage > 1) {
        showIndexTemp = indexPage * pageSize - pageSize;
    }

    const dataAction = [
        {
            id: 2,
            name: t("exchange_account_pay")
        },
        {
            id: 3,
            name: t("delete_all_product")
        },
        {
            id: 4,
            name: t("info_customer")
        },
        {
            id: 5,
            name: t("view_list_order")
        },
        {
            id: 6,
            name: t("shut_down")
        },
        {
            id: 7,
            name: t("print_bill")
        },
        {
            id: 8,
            name: t("view_report")
        },
        {
            id: 9,
            name: t("all_action")
        },
        {
            id: 10,
            name: t("enter_customer")
        },
        {
            id: 11,
            name: t("start_scaner")
        },
    ]

    useEffect(() => {
        const handleConfirmChange = () => {
            onConfirmModal()
        }

        window.eventEmiter.on("eventAlt4", handleConfirmChange);
        return () => {
            window.eventEmiter.off("eventAlt4", handleConfirmChange);
        };
    })

    const onConfirmModal = () => {
        confirm({
            title: t("warning"),
            content: t("remove_all_product_in_order"),
            onOk() {
                data.products = []
            },
            onCancel() {
                console.log('Cancel');
            },
        });

    }

    const onClickAction = (id) => {
        switch (id) {
            case 2:
                window.eventEmiter.emit("eventChangePayment");
                break;
            case 3:
                onConfirmModal()
                break;
            case 4:
                setOpenModalInfoCustomer(true)
                break;
            case 3:
                break;
            case 6:
                shortcutRef.current.open();
                break;
            case 7:
                window.eventEmiter.emit("eventAlt1");
                break;
            case 10:
                window.eventEmiter.emit("eventSelectCustomer");
                break;
        }
    }

    const items: MenuProps['items'] = cacheStore.listCustomerTypes.map(x => {
        return {
            key: x.id!, label: x.name
        }
    })


    return (
        <>
            <div className="relative w-full flex flex-col space-y-4 border-t-4 bg-white">
                {isOpen && <div className={classNames("w-full flex justify-center absolute -top-3")} >
                    <button className='z-10' onClick={() => setIsOpen(!isOpen)}>
                        <IconBase icon={isOpen ? "arrowdown" : "arrowdup"} className="border-green-400 border bg-white rounded-full cursor-pointer" color={Colors.green[500]} />
                    </button>
                </div>}
                <CollapseExtend isOpen={isOpen}>
                    <div className='flex flex-col w-full h-[486px] -translate-y-4'>
                        <div className='flex flex-row justify-between items-center border-b border-gray-100 px-3'>
                            {type === "product" ? <div className='flex flex-row items-center gap-2 w-full'>
                                <Dropdown
                                    dropdownRender={()=><CategoriesContainer
                                        listCategory={listCategory}
                                        setLisCategory={setLisCategory}
                                        listSelected={(value) => handleCategoriesSelect(value)}
                                    />
                                    }
                                    placement='bottomRight'
                                    trigger={['click']}
                                    arrow={{ pointAtCenter: true }}
                                    onOpenChange={(value) => {
                                    }}
                                >
                                    <ButtonIcon
                                        icon='category-outline'
                                        size='small'
                                        onClick={() => {
                                            setGrid(false);
                                        }}
                                        color={categorySelect?.id ? Colors.green[600] : Colors.gray[700]} />
                                </Dropdown>
                                <div
                                    className={
                                        'border border-gray-100 px-3 w-1/2 my-[6px] ml-3 h-9 flex group-focus-within:border-blue-600 items-center rounded '
                                    }
                                >
                                    <IconBase icon='search-outline' size={'16px'} />
                                    <input
                                        className='w-full text-md ml-2 bg-transparent outline-none border-0'
                                        placeholder={t("search")!}
                                        onChange={debounce((value) => {
                                            filter.query = value.target.value;
                                            onRefresh()
                                        }, 500)}
                                    />
                                </div>
                                <div className="flex flex-row items-center p-3 space-x-2">
                                    <span>{t("price_group")}:</span>
                                    <Dropdown
                                        trigger={["click"]}
                                        menu={{
                                            items: items,
                                            activeKey: String(priceTarget),
                                            onClick: (item) => {
                                                setPriceTarget(Number(item.key))
                                            }
                                        }}
                                    >
                                        <button className="flex flex-row space-x-2  items-center">
                                            <div className="flex flex-row items-center">
                                                <span>{cacheStore.listCustomerTypes?.find(el => el?.id == priceTarget)?.name}</span>
                                                <IconBase icon="arrowdown" size={"16px"} color={Colors.gray[700]} />
                                            </div>
                                        </button>
                                    </Dropdown>
                                </div>
                            </div>
                                :
                                <div
                                    className='p-1'>
                                    <ButtonIcon
                                        icon='market-outline'
                                        size='small'
                                        onClick={() => setType("product")}
                                    />
                                </div>
                            }
                            <div
                                onClick={() => setType("quick")}
                                className="flex flex-row items-center gap-2 cursor-pointer">
                                <IconBase icon="access-outline" size={28} color={Colors.blue[400]} />
                                <span className='text-lmd font-medium text-blue-400 flex-none'>{t("instruction")}</span>
                            </div>
                        </div>
                        {type === "product" &&
                            <div className='w-full flex flex-col'>
                                <SwiperProductCategories
                                    onSelectCateGoryFilter={(category) => handleCateGoryFilter(category)}
                                />
                            </div>}
                        {type === "product" && <div className='flex flex-row justify-between w-full border-b border-gray-100 bg-gray-50 items-center px-3'>
                            <span>{categorSelected?.id ? categorSelected.name : t("all_product")}</span>
                            <div className="flex flex-row items-center ">
                                <span className='text-xs mr-2 text-gray-800'>
                                    {showIndexTemp}-{pageSizeTemp} {t('of')} {total} {t("product")}
                                </span>
                                <ButtonIcon icon='arrowleft' onClick={onPrev} size='xs' className='bg-gray-50'
                                    disabled={indexPage === 1}
                                />
                                <ButtonIcon icon='arrowright' onClick={onNext} size='xs' className='bg-gray-50'
                                    disabled={pageSize * indexPage >= total}
                                />
                                <ButtonIcon
                                    icon='numberedlist-outline'
                                    size='small'
                                    onClick={() => {
                                        setGrid(false);
                                    }}
                                    color={!isGrid ? Colors.green[500] : Colors.gray[500]}
                                />
                                <ButtonIcon
                                    icon='grid'
                                    size='small'
                                    onClick={() => {
                                        setGrid(true);
                                    }}
                                    color={isGrid ? Colors.green[500] : Colors.gray[500]}
                                />
                            </div>
                        </div>}
                        {type === "product" &&
                            <ListProductSelection />
                        }
                        {type === "quick" &&
                            <div className='w-full flex flex-col pt-2.5 px-2.5 gap-2.5'>
                                <div className='flex flex-row justify-between items-center'>
                                    <span className='text-lmd font-medium'>{t("all_action_quick")}</span>
                                    <ButtonIcon
                                        onClick={() => setType("product")}
                                        size='xs'
                                        icon='close-outline'
                                    />
                                </div>
                                <div className=" justify-center items-center grid grid-cols-6 gap-2.5 " >
                                    {dataAction.map((temp, index) => (
                                        <button onClick={() => onClickAction(temp.id)} key={index} className="px-1 bg-green-50  h-16 items-center flex justify-center rounded-lg text-center">
                                            <span> {temp.name} </span>
                                        </button>)
                                    )}
                                </div>
                            </div>
                        }
                    </div>
                </CollapseExtend>
            </div>
            {!isOpen && <button
                onClick={() => setIsOpen(!isOpen)}
                className='absolute h-[60px] w-[60px] bottom-8 left-8 rounded-full shadow-lg border border-gray-100'>
                <IconBase icon="market-outline" size={28} color={Colors.green[500]} />
            </button>}
            {/* <Modal className="ant-detail-product" centered open={openModalInfoCustomer} footer={null} title={null} closable={false} onCancel={() => setOpenModalInfoCustomer(false)}>
                <div className="w-full h-full flex flex-col ">
                    <ModalInfoCustomer />
                </div>
            </Modal> */}
        </>
    )
})
