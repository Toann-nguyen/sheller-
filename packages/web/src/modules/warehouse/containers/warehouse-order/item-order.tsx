import { Dropdown, MenuProps } from 'antd';
import classNames from 'classnames';
import { GroupCodeKey, PermissionShortKey, checkPermission, currencyFormat } from 'core-common';
import { OrderWarehouseModel } from 'core-model';
import { OrderWarehouseListContextType } from 'core-modules';
import moment from 'moment';
import { useContext, useMemo, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { IconBase } from 'web-components';
import { ItemListVendor } from '../../components/item-list-vendors';
interface IProps {
    item: OrderWarehouseModel;
    context?: any;
}
export const ItemOrder = ({ item, context }: IProps) => {
    const divRef = useRef<HTMLDivElement>(null);
    const { setCreate, setItemUpdate } = useContext(
        context
    ) as OrderWarehouseListContextType;
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'order_list' });

    const vendors = item?.products?.map((x, i) => x.vendor_info?.name);
    const grand_total = useMemo(() => {
        let total = 0;
        item?.products?.forEach((x) => {
            let totalCurrentProduct = 0
            let totalTaxPercent = 0;
            if (x.tax && x.tax.length > 0) {
                totalTaxPercent = x.tax.reduce((a, b) => a + Number(b.rate), 0)
            }
            if (x.expected_qty && x.expected_qty.length > 0) {
                totalCurrentProduct = x.expected_qty?.reduce((a, b) => a + Number(b.value_total), 0);
            }
            if (totalTaxPercent > 0) {
                totalCurrentProduct = totalCurrentProduct + totalCurrentProduct * totalTaxPercent / 100;
            }
            total += totalCurrentProduct;
        });
        return total;
    }, [item])

    const menus: MenuProps['items'] = [
        {
            icon: <IconBase icon='printer-outline' size={"16px"} />,
            key: 'print',
            label: t('print_bill')
        },
        {
            icon: <IconBase icon='edit-outline' size={"16px"} />,
            key: 'edit',
            label: t('edit_bill')
        }
    ];
    const onSelectType = (key, item) => {
        if (key == 'edit') {
            if (checkPermission(GroupCodeKey.purchase_order_lists)?.find(x => x === PermissionShortKey.update)) {
                setItemUpdate(item)
                setCreate(true);
            }
        }
    }

    return (
        <div
            ref={divRef}
            className={classNames(' flex flex-row group2 w-full')}
        >
            <div className="w-full relative px-3 py-2 hover:shadow-[0_1px_4px_rgba(0,0,0,0.3)] cursor-pointer transition-shadow z-0 hover:z-0"
            // onClick={() => {
            //     setItemUpdate(item)
            //     setCreate(true);
            // }}
            >
                <div className="w-full flex flex-row flex-none items-center justify-between">
                    <span className='text-llg font-medium text-black'>{item?.code}</span>
                    <div className="w-1/4">
                        <div className="w-full flex justify-end">
                            <Dropdown
                                trigger={["click"]}
                                menu={{
                                    items: menus,
                                    selectable: true,
                                    onClick: ({ key }) => {
                                        onSelectType(key, item)
                                    }
                                }}
                            >
                                <button className=''>
                                    <IconBase icon='more-2' size={'20px'} />
                                </button>
                            </Dropdown>

                        </div>
                    </div>
                </div>
                <div className='w-full flex flex-row flex-none items-center'>
                    <div className='w-5/12 flex flex-col items-center justify-center'>
                        <div className="w-full flex flex-row items-start">
                            <div className="w-1/2 flex flex-col">
                                <div className="w-full flex flex-row items-center space-x-[6px]">
                                    <IconBase icon='clock-outline' size={'16px'} />
                                    <span className='font-normal text-md'>
                                        {t('created_at')}: {moment(item.created_at).format('DD/MM/YYYY')}
                                    </span>
                                </div>
                                <div className="w-full flex flex-row items-center space-x-[6px]">
                                    <IconBase icon='profile-outline' size={'16px'} />
                                    <span className='font-normal text-md'>
                                        {t('created_by')}: {item?.created_by?.fullname}
                                    </span>
                                </div>
                                <div className="w-full flex flex-row items-center space-x-[6px]">
                                    <IconBase icon='profile-outline' size={'16px'} />
                                    <span className='font-normal text-md'>
                                        {t('order_by')}: {item?.order_by?.fullname}
                                    </span>
                                </div>
                            </div>
                            <div className="w-1/2 flex flex-col">
                                <div className="w-full flex flex-row items-center space-x-[6px]">
                                    <IconBase icon='storehouse-outline' size={'16px'} />
                                    <span className='font-normal text-md'>
                                        {t('import_warehouse')}: {item?.warehouse?.name}
                                    </span>
                                </div>
                                <div className="w-full flex flex-row items-center space-x-[6px]">
                                    <IconBase icon='clock-outline' size={'16px'} />
                                    <span className='font-normal text-md'>
                                        {t('imported_at')}: {item.import_at && moment(item?.import_at).format('DD/MM/YYYY')}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="w-3/12 flex flex-col items-center justify-center">
                        {vendors && vendors?.filter((x, i) => i < 2).map((it, index) =>
                            <span key={index} className='text-black'>{it}</span>
                        )}

                        {vendors && vendors?.length > 2 &&
                            <Dropdown dropdownRender={()=><ItemListVendor vendors={vendors} />}
                                trigger={["click", "hover"]}
                            >
                                <button className='text-lxs text-blue-400 underline underline-offset-2'>
                                    <span>{t('show_more')} {vendors?.length - 2} {t('vendor')}</span>
                                </button>
                            </Dropdown>
                        }
                    </div>
                    <div className="w-2/12 flex flex-col items-center justify-center">
                        <span className='font-normal text-md'>{t("grand_total")}</span>
                        <span className='font-medium text-lmd'>{currencyFormat(grand_total)}</span>
                    </div>
                    <div className="w-1/12 flex flex-col items-center justify-center">
                        <span className={classNames("font-medium",
                            { "text-green-400": item.status == 3 },
                            { "text-red-400": item.status == 1 },
                            { "text-gray-900": item.status == 5 },
                        )}
                        >{item.status_title}</span>
                    </div>

                    {/* <div className="w-1/12 flex flex-col items-end justify-center z-50">
                        <IconBase icon='delete-outline' size={16} />
                    </div> */}
                </div>
            </div>
        </div>
    );
};
