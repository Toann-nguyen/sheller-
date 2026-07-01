import { MenuProps, Modal } from 'antd';
import classNames from 'classnames';
import { InventoryListModel } from 'core-model';
import { useManagementInventoryWarehousesContext } from 'core-modules';
import { INVENTORY_STATUS } from 'core-server';
import moment from 'moment';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { ButtonBase, IconBase } from 'web-components';
import './modal-view-item-inventory/modal-view-inventory.css';
import { ModalViewOrder } from './modal-view-item-inventory/modal-view-order';
import { ModalViewTransitionBill } from './modal-view-item-inventory/modal-view-transit-bill';
interface IProps {
    item: InventoryListModel
    context?: any;
}
export const InventoryItem = ({ item, context }: IProps) => {
    const { setItemUpdate, setCreateOrUpdate } = useManagementInventoryWarehousesContext()
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: "inventory_item" });
    const [closeModalOrderList, setCloseModalOrderList] = useState(false)
    const [closeModalTransitionList, setCloseModalTransitionList] = useState(false)

    const handleUpdateBill = (item) => {
        setItemUpdate(item)
        setCreateOrUpdate(true);
    }

    const renderReasonType = (type) => {
        switch (type) {
            case 1:
                return (
                    t("check_by_product")
                )
            case 2:
                return (
                    t("check_by_position")
                )
            case 3:
                return (
                    t("check_by_order")
                )
            case 4:
                return (
                    t("check_by_transit_require")
                )
            default:
                return null
        }
    }

    const menus: MenuProps['items'] = [
        {
            key: 'print',
            label: 1
        },
        {
            key: 'check',
            label: 2
        },
        {
            key: 'edit',
            label: 3
        }
    ];

    return (
        <div className='group hover:shadow-md group w-full flex flex-col px-3 pt-2 pb-3 space-y-1.5'>
            <div className='w-full flex flex-row justify-between'>
                <span className='font-medium text-llg'>{item.code}</span>
                {/* <Dropdown
                    trigger={['click']}
                    menu={{
                        items: menus,
                        selectable: true,
                        onClick: ({ key }) => {
                            // onSelectType(key, item);
                        }
                    }}
                >
                    <button className=''>
                        <IconBase icon='more-2' size={'12px'} />
                    </button>
                </Dropdown> */}
            </div>
            <div className='w-full flex flex-row items-start'>
                <div className='flex-1 flex flex-col space-y-1.5'>
                    <div className='w-full flex flex-row space-x-1.5'>
                        <IconBase icon='profile-outline' size={"14px"} />
                        <span className='text-lmd font-normal'>{t("create_by")}: {item?.created_by?.fullname}</span>
                    </div>
                    <div className='w-full flex flex-row space-x-1.5'>
                        <IconBase icon='clock-outline' size={"14px"} />
                        <span className='text-lmd text-gray-500 font-normal'>{t("create_at")}: {moment(item?.created_at).format("DD/MM/YYYY")}</span>
                    </div>
                </div>
                <div className='flex-1 flex flex-col space-y-1.5'>
                    <div className='w-full flex flex-row space-x-1.5'>
                        <IconBase icon='profile-outline' size={"14px"} />
                        <span className='text-lmd font-normal'>{t("checker")}: {item?.checking_by?.fullname}</span>
                    </div>
                    <div className='w-full flex flex-row space-x-1.5'>
                        <IconBase icon='clock-outline' size={"14px"} />
                        <span className='text-lmd text-gray-500 font-normal'>{t("deadline_at")}: {item?.due_date ? moment(item?.due_date).format("DD/MM/YYYY") : ""}</span>
                    </div>
                </div>
                <span className='flex-1 text-gray-700 text-lmd'>{renderReasonType(item.reason_type)}</span>
                {item.reason_type != 3 && item.reason_type != 4 && <span className='flex-1'></span>}
                {item.reason_type == 3 && <span onClick={() => { setCloseModalOrderList(true) }} className='cursor-pointer flex-1 text-blue-400 text-lmd underline'>{t("order_list")}</span>}
                {item.reason_type == 4 && <span onClick={() => { setCloseModalTransitionList(true) }} className='cursor-pointer flex-1 text-blue-400 text-lmd underline'>{t("transition_bill_list")}</span>}
                <ButtonBase
                    className='invisible group-hover:visible'
                    size='small'
                    onClick={() => { handleUpdateBill(item) }}
                    type='button'
                    iconLeft='reload1-outline'
                    template='ActionBlueOutline'
                    label={t("update") || ""}
                />
                <div className='flex-1 flex flex-row items-center justify-end'>
                    <span
                        className={classNames('text-lmd font-medium',
                            { "text-green-500": item.status == INVENTORY_STATUS.STATUS_NEW },
                            { "text-orange-400": item.status == INVENTORY_STATUS.STATUS_IN_PROGRESS },
                            { "text-blue-600": item.status == INVENTORY_STATUS.STATUS_FINISHED },
                            { "text-red-300": item.status == INVENTORY_STATUS.STATUS_CANCELED }
                        )}>
                        {item.status_title}
                    </span>
                    <button
                        onClick={() =>
                            window.alert('Tính năng đang được phát triển')
                        }
                    >
                        <IconBase className="ml-[62px] mr-10" icon='delete-outline' size={"14px"} color={Colors.gray[400]} />
                    </button>
                </div>
            </div>
            <Modal
                closable={false}
                open={closeModalOrderList}
                footer={null}
                onCancel={() => {
                    setCloseModalOrderList(false);
                }}
                className='ant-modal-view-inventory'
            >
                <ModalViewOrder onCloseModal={setCloseModalOrderList} item={item} />
            </Modal>
            <Modal
                closable={false}
                open={closeModalTransitionList}
                footer={null}
                onCancel={() => {
                    setCloseModalTransitionList(false);
                }}
                className='ant-modal-view-inventory'
            >
                <ModalViewTransitionBill onCloseModal={setCloseModalTransitionList} item={item} />
            </Modal>
        </div>
    );
};
