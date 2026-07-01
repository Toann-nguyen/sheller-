import { Dropdown, MenuProps, Modal } from 'antd';
import { ROLE, StatusAssign, StatusFilterContact } from 'core-assets';
import { checkPermissionRole } from 'core-common';
import { AssignCustomerProvider, ContactsContextType, CustomerContextType, RequestCareOfflineProvider, RevokeMultiCustomerProvider } from 'core-modules';
import { observer } from 'mobx-react';
import moment from 'moment';
import { useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ModalRequestCareOffline } from 'src/modules/sale/containers/modal-request-care-offline/modal-request-care-offline';
import { ButtonAdd, ButtonBase, DatePickerCustom, Toast } from 'web-components';
import { ModalAssignCustomer } from '../../containers/modal-assign-multi-customer/modal-assign-multi-customer';
import { ModalEvictionMutipleCustomer } from '../../containers/modal-eviction-customer/modal-eviction-mutiple-customer';
interface IProps {
    context: any;
}

export const CustomerHeaderContainer = observer((props: IProps) => {
    const { isImport, isCreate, setCreate, filter, setImport, onRefresh } = useContext(props.context) as ContactsContextType;
    const { dataSelect } = useContext(props.context) as CustomerContextType;
    const [assignCustomer, setAssign] = useState<boolean>();
    const [t, i18n, ready] = useTranslation('customer', { keyPrefix: 'header' },);
    const [tFilter] = useTranslation('contact', { keyPrefix: 'filter' })
    const [openSelectWarehouse, setOpenWarehouse] = useState<boolean>(false);
    const [requestOffline, setRequestOffline] = useState<boolean>(false);
    const [eviction, setEviction] = useState<'eviction' | 'eviction_assign'>();
    // const { data } = useListOWarehouseContext()
    // useEffect(() => {
    //     if (data) {
    //         filter.owarehouse = data.find(x => x.id === null);
    //         filter.owarehouse_id = undefined;
    //     }
    // }, [data])

    let items: MenuProps['items'] = [
        {
            key: StatusFilterContact.created_at,
            label: tFilter('created_at'),
        },
        {
            key: StatusFilterContact.imported_at,
            label: tFilter('imported_at'),
        },
        {
            key: StatusFilterContact.assign_date,
            label: tFilter('assign_date'),
        },
        {
            key: StatusFilterContact.level_transition_date,
            label: tFilter('level_transition_date'),
        },
        // {
        //     key: StatusFilterContact.callback,
        //     label: t('callback'),
        // },
    ];

    const onAssign = () => {
        let soemItemUnReVoke = dataSelect.some(el => el.state == StatusAssign.STATE_WAITING_CARE)
        if (soemItemUnReVoke) {
            Toast(t('asign_fail'), 'warning')
            return
        }
        setAssign(true);
    }

    const onRevoke = () => {
        let someItemHasUnAsign = dataSelect.some(el => el.state != StatusAssign.STATE_WAITING_CARE)
        if (someItemHasUnAsign) {
            Toast(t('revoke_fail'), 'warning')
            return
        }
        setEviction('eviction')
    }

    const onRequestOffline = () => {
        let someItemHasUnAsign = dataSelect.some(el => el.state != StatusAssign.STATE_WAITING_CARE)
        if (someItemHasUnAsign) {
            Toast(t('meet_up_fail'), 'warning')
            return
        }
        setRequestOffline(true)
    }

    const onSelectType = (item) => {
        filter.types[0].type = item.key;
        onRefresh();
    }



    let lst = dataSelect

    if (isCreate) return null;

    if (checkPermissionRole(ROLE.ROLE_TYPE_OWS_SALE_STAFF)) {
        items = items.filter(x => x?.key === StatusFilterContact.assign_date || x?.key === StatusFilterContact.level_transition_date)
    }

    let menuAction = [
        {
            key: '1',
            label: t('assign'),
            onClick: onAssign
        },
        {
            key: '3',
            label: t('eviction_time'),
            onClick: onRevoke,
        },
        {
            key: '2',
            label: t('request_care_offline'),
            onClick: onRequestOffline
        },
    ]

    if (checkPermissionRole(ROLE.ROLE_TYPE_OWS_SALE_STAFF)) {
        menuAction = menuAction.filter(x => x?.key === "2")
    }

    return (
        <div className='h-[52px] px-3 flex justify-between items-center border-b flex-none border-gray-100'>
            <span className='text-llg font-medium'>{t("title")}</span>
            {/* <div className='flex flex-row space-x-4'>
                <Dropdown
                    dropdownRender={()=>
                        <ListOwarehouse
                            activeId={filter.owarehouse_id}
                            onFilter={(item) => {
                                if (item.id === null) {
                                    filter.owarehouse_id = undefined;
                                } else {
                                    filter.owarehouse_id = String(item.id);
                                }
                                filter.owarehouse = item;
                                onRefresh()
                                setOpenWarehouse(false)
                            }} />
                    }
                    open={openSelectWarehouse}
                    placement='bottomLeft'
                    trigger={['click']}
                    arrow={{ pointAtCenter: true }}
                    onOpenChange={(value) => setOpenWarehouse(value)}
                >
                    <div className='flex flex-row items-center space-x-1 relative'>
                        <span>{t('warehouse')}</span>
                        <ButtonBase
                            label={filter.owarehouse?.name || t('select_warehouse')!}
                            iconLeft={filter.owarehouse?.id === null ? 'contactstore-outline' : "database"}
                            iconRight='arrowdown'
                            size='small'
                            template='ActionBase'
                            onClick={() => { setOpenWarehouse(!openSelectWarehouse) }}
                        />
                    </div>
                </Dropdown>
             
            </div> */}
            <div className='flex flex-row space-x-2'>
                <div className="flex flex-row bg-gray-50 items-center px-2 space-x-3 rounded-md">
                    <Dropdown
                        trigger={["click"]}
                        menu={{
                            items,
                            selectable: true,
                            defaultSelectedKeys: [filter.types[0].type],
                            onClick: onSelectType
                        }}
                    >
                        <button className="space-x-1">
                            <span className="text-lmd font-medium">{tFilter(filter.types[0].type)}</span>
                        </button>
                    </Dropdown>
                    <DatePickerCustom
                        onChange={(start, end) => {
                            filter.types[0].start = start.format('DD-MM-YYYY');
                            filter.types[0].end = end.format('DD-MM-YYYY');
                            onRefresh()
                        }}
                        startDate={moment(filter.types[0].start, "DD-MM-YYYY")}
                        endDate={moment(filter.types[0].end, "DD-MM-YYYY")}
                    />
                </div>
                {dataSelect.length > 0 && (
                    <ButtonAdd
                        menus={menuAction}
                        iconLeft={"addcontact-outline"}
                        label={menuAction[0].label}
                        template='ActionBlueOutline'
                        onClick={menuAction[0].onClick}
                    />
                )}
                <ButtonBase
                    iconLeft='add-outline'
                    label={t('add_new') || ''}
                    size='xs'
                    onClick={() => setCreate(true)}
                    template='ActionBlueOutline'
                />
            </div>
            {assignCustomer && (
                <Modal
                    closable={false}
                    open={assignCustomer !== undefined}
                    style={{ height: 564 }}
                    footer={null}
                    onCancel={() => {
                        setAssign(undefined);
                    }}
                    className='ant-assign-customer'
                >
                    <AssignCustomerProvider>
                        <ModalAssignCustomer onCloseModal={setAssign} _listCustomer={lst}
                            context={props.context}
                        />
                    </AssignCustomerProvider>
                </Modal>
            )}
            {eviction && (
                <Modal
                    closable={false}
                    open={eviction !== undefined}
                    style={{ height: 564 }}
                    footer={null}
                    onCancel={() => {
                        setEviction(eviction);
                    }}
                    className='ant-eviction'
                >
                    <RevokeMultiCustomerProvider _listCustomer={dataSelect}>
                        <ModalEvictionMutipleCustomer listCustomer={dataSelect} onCloseModal={setEviction} template={eviction} />
                    </RevokeMultiCustomerProvider>
                </Modal>
            )}
            {requestOffline && (
                <Modal
                    closable={false}
                    open={requestOffline !== undefined}
                    style={{ height: 564 }}
                    footer={null}
                    onCancel={() => {
                        setRequestOffline(false);
                    }}
                    className='modal-request-care-offline'
                >
                    <RequestCareOfflineProvider listCustomer={dataSelect}>
                        <ModalRequestCareOffline onCloseModal={() => setRequestOffline(false)} />
                    </RequestCareOfflineProvider>
                </Modal>
            )}
        </div>
    );
})
