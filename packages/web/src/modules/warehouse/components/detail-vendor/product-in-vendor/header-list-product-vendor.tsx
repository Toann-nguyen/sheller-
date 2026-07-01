import { Dropdown } from "antd";
import { IBaseContextType } from "core-context";
import { debounce } from "debounce";
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { ModalCreateProductInVendor } from "src/modules/warehouse/containers/vendor-detail/product-vendor-detail/create-product-vendor-detail/modal-create-product-in-vendor";
import { Colors } from "web-assets";
import { ButtonAdd, ButtonIcon, IconBase } from "web-components";
import { IItemSort } from "web-container";

interface IProps<T, F> {
    context: any;
    dataSort?: IItemSort[];
}

export const HeaderListProductVendor = <T, F>({ dataSort, context }: IProps<T, F>) => {
    const {
        isShowFilter,
        setShowFilter,
        setShowSetting,
        dataView,
        onRefresh,
        filter,
        data,
        dataSelect,
        setDataSelect
    } = useContext(context) as IBaseContextType<T, F>;

    let isHidden = dataView.length > 0;
    const [t] = useTranslation("vendor", { keyPrefix: "detail" });
    const [open, setOpen] = useState<boolean>(false);
    const [stateAction, setStateAction] = useState<string>("create");


    const onToggleAction = () => {
        if(stateAction === "create") {
            setOpen(true)
        }
    }

    return (
        <>
            <div className='px-3 h-auto min-w-[440px] w-full flex-none flex flex-row space-x-1 justify-between'>
                <div
                    className={
                        'border border-gray-100 px-3 w-1/2 my-[6px]  h-9 flex group-focus-within:border-blue-600 items-center rounded '
                    }
                >
                    <IconBase icon='search-outline' size={'16px'} />
                    <input
                        className='w-full text-md ml-2 bg-transparent outline-none border-0'
                        placeholder={t("search_by_name")!}
                        onChange={debounce((value) => {
                            filter.query = value.target.value;
                            onRefresh()
                        }, 500)}
                    />
                </div>

                <div className='flex flex-row items-center'>
                    {dataSort && (
                        <Dropdown
                            trigger={['click']}
                            menu={{
                                items: dataSort as any,
                                selectable: true,
                                defaultSelectedKeys: [dataSort[0]?.key],
                                onClick: (item) => {
                                    filter.sort = item.key;
                                    onRefresh();
                                }
                            }}
                        >
                            <button className='space-x-1 flex flex-row items-center'>
                                <ButtonIcon icon='sort-outline' size='small' />
                                {!isHidden && (
                                    <>
                                        <span className='text-lmd font-medium'>
                                            {dataSort?.find((x) => x.key === filter.sort)?.label}
                                        </span>
                                        <IconBase icon='arrowdown' size={'16px'} />
                                    </>
                                )}
                            </button>
                        </Dropdown>
                    )}
                    <ButtonAdd
                        menus={[
                            {
                                key: '1',
                                label: t('add_new_order'),
                                icon: <IconBase icon='order-outline' color={Colors.gray[700]} size={16} />,
                                onClick: () => {
                                    setStateAction("create")
                                    setOpen(true)
                                }
                            },
                            {
                                key: '2',
                                label: t('request_a_quote'),
                                icon: <IconBase icon='pricing-outline' color={Colors.gray[700]} size={16} />,
                                onClick: () => {
                                    setStateAction("service")
                                }
                            }
                        ]}
                        iconLeft={"product-outline"}
                        label={t('add_new_product') || ''}
                        template='ActionBlueOutline'
                        className="ml-4"
                        onClick={() => {
                            onToggleAction()
                        }}
                    />

                    {open && <ModalCreateProductInVendor open={open} setOpen={setOpen} />}
                </div>
            </div>
        </>
    );
}
