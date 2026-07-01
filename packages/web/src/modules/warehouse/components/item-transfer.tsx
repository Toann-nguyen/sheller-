import { MenuProps } from "antd";
import { GroupCodeKey, PermissionShortKey, checkPermission } from "core-common";
import { TRANSFER_STATUS, TRANSFER_TYPE, TransferModel } from "core-model";
import { useManagementTransferWarehouseWarehousesContext } from "core-modules";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { ButtonBase, IconBase } from "web-components";


interface IProps {
    item: TransferModel;
    context?: any;
}
export const ItemTransfer = ({ item, context }: IProps) => {
    const { setItemUpdate, setCreateOrUpdate } = useManagementTransferWarehouseWarehousesContext()
    const [t] = useTranslation('transfer');
    const menus: MenuProps['items'] = [
        {
            icon: <IconBase icon='printer-outline' size={"16px"} />,
            key: 'print',
            label: t('print_import')
        },
        {
            icon: <IconBase icon='storehouse-outline' size={"16px"} />,
            key: 'import',
            label: t('import')
        },
        {
            icon: <IconBase icon='edit-outline' size={"16px"} />,
            key: 'edit',
            label: t('edit_import')
        }
    ];


    const handleUpdateBill = (itemInfo) => {
        setCreateOrUpdate(true)
        setItemUpdate(itemInfo)
    }

    return (
        <div className=' flex flex-col group px-3 py-2 group2 hover:shadow-[0px_1px_4px_rgba(0,0,0,0.3)] w-full'>
            <div className="flex flex-row justify-between items-center w-full">
                <div className="flex flex-row space-x-1 cursor-pointer" onClick={() => {
                    if (item.status !== TRANSFER_STATUS.STATUS_DRAFT && item.status !== TRANSFER_STATUS.STATUS_CANCELED) {
                        return window.open('/warehouses/transfer/' + item.id, '_blank')
                    }
                    return null

                }}>
                    <span className='font-medium text-llg text-black'>{item.code}</span>
                    {item.reason_type == TRANSFER_TYPE.PRODUCT && <span className='font-medium text-llg text-blue-600'>({t("product")})</span>}
                    {item.reason_type == TRANSFER_TYPE.PACKAGE && <span className='font-medium text-llg text-blue-600'>({t("package")})</span>}
                </div>

                {/* <Dropdown
                    trigger={["click"]}
                    menu={{
                        items: menus,
                        selectable: true,
                        onClick: ({ key, domEvent }) => {
                            // onSelectType(key, item)
                            domEvent.stopPropagation();
                        }
                    }}
                >
                    <button className=''
                        onClick={(e) => e.stopPropagation()}
                    >
                        <IconBase icon='more-2' size={'12px'} />
                    </button>
                </Dropdown> */}
            </div>

            <div className="flex flex-row items-center justify-between">
                <div className="w-4/12 flex flex-col">
                    <div className='w-full flex flex-row items-center space-x-[6px]'>
                        <IconBase icon='profile-outline' size={'16px'} />
                        <span className='font-normal text-md'>
                            {t('person_create')}: {item.created_by?.fullname}
                        </span>
                    </div>
                    <div className='w-full flex flex-row items-center space-x-[6px] text-gray-500'>
                        <IconBase icon='clock-outline' size={'16px'} />
                        <span className='font-normal text-md'>
                            {t('created_at')}: {moment(item.created_at).format('DD/MM/YYYY')}
                        </span>
                    </div>
                    <div className='w-full flex flex-row items-center space-x-[6px] text-gray-500'>
                        <IconBase icon='clock-outline' size={'16px'} />
                        <span className='font-normal text-md'>
                            {t('transfer_term')}: {moment().format('DD/MM/YYYY')}
                        </span>
                    </div>
                </div>
                <div className="w-4/12 flex flex-col items-start">
                    <span className="font-normal text-md text-gray-500">{t("receive_warehouse")}: <span className="font-medium text-black">{item?.to_warehouse?.name}</span></span>
                    <span className="text-lmd font-medium">{item?.to_warehouse?.address} {item.to_warehouse?.ward?.name} {item.to_warehouse?.district?.name} {item.to_warehouse?.province?.name}</span>
                </div>
                <div className="w-2/12  group2-hover:visible group2-focus-within:visible invisible">
                    {checkPermission(GroupCodeKey.stock_transfer_lists)?.find(x => x === PermissionShortKey.add) &&
                        <>
                            {(item.status === TRANSFER_STATUS.STATUS_WAIT_ACCEPTANCE || item.status === TRANSFER_STATUS.STATUS_DRAFT) &&
                                <ButtonBase
                                    className=""
                                    size="small"
                                    template="ActionBlueOutline"
                                    label={t("edit") || ""}
                                    iconLeft="reload1-outline"
                                    onClick={() => handleUpdateBill(item)}
                                />
                            }
                        </>
                    }
                </div>
                {item.status == TRANSFER_STATUS.STATUS_WAIT_ACCEPTANCE && <span className="w-1/3 text-orange-400 text-center font-medium">{item.status_title}</span>}
                {item.status == TRANSFER_STATUS.STATUS_ACCEPTED && <span className="w-1/3 text-center text-green-500 font-medium">{item.status_title}</span>}
                {item.status == TRANSFER_STATUS.STATUS_DISCUSSING && <span className="w-1/3 text-orange-400 text-center font-medium">{item.status_title}</span>}
                {item.status == TRANSFER_STATUS.STATUS_CANCELED && <span className="w-1/3 text-red-400 text-center font-medium">{item.status_title}</span>}
                {item.status == TRANSFER_STATUS.STATUS_REFUSE && <span className="w-1/3 text-red-400 text-center font-medium">{item.status_title}</span>}
                {item.status == TRANSFER_STATUS.STATUS_DRAFT && <span className="w-1/3 text-gray-900 text-center font-medium">{item.status_title}</span>}
                <div className="1/12" />
            </div>
        </div>
    )

}
