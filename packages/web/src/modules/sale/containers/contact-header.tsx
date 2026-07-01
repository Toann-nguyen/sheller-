import { Dropdown, MenuProps, Modal } from 'antd';
import { ROLE, StatusAssign, StatusFilterContact } from 'core-assets';
import { GroupCodeKey, PermissionShortKey, checkPermission, checkPermissionRole } from 'core-common';
import { AssignContactProvider, ContactsContextType, RequestCareOfflineProvider, RevokeMultiContactProvider } from 'core-modules';
import { observer } from 'mobx-react';
import moment from 'moment';
import { useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ButtonAdd, DatePickerCustom, Toast } from 'web-components';
import '../containers/modal-add-warehouse/modal-add-warehouse.css';
import '../containers/modal-assign-contact/modal-assign-contact.css';
import '../containers/modal-request-care-offline/modal-request-care-offline.css';
import { ModalAssignContact } from './modal-assign-contact/modal-assign-contact';
import { ModalEvictionMultiContact } from './modal-eviction-multi-contact/modal-eviction-multi-contact';
import { ModalRequestCareOffline } from './modal-request-care-offline/modal-request-care-offline';
interface IProps {
    context: any;
}

export const ContactHeaderContainer = observer((props: IProps) => {
    const { dataSelect, isImport, isCreate, setCreate, filter, setFilter, setImport, onRefresh, openEmail, setIsOpenEmail } = useContext(props.context) as ContactsContextType;
    const [assignContact, setAssign] = useState<boolean>();
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'warehouse_dropdown' },);
    const [tContact] = useTranslation('contact');
    const [tFilter] = useTranslation('contact', { keyPrefix: 'filter' })
    const [openSelectWarehouse, setOpenWarehouse] = useState<boolean>(false);
    const [stateAction, setStateAction] = useState<"create" | "import">("create");
    // const { data } = useListOWarehouseContext()
    const [eviction, setEviction] = useState<'eviction' | 'eviction_assign'>();
    const [requestOffline, setRequestOffline] = useState<boolean>(false);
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
    ];

    // useEffect(() => {
    //     if (data) {
    //         filter.owarehouse = data.find(x => x.id === null);
    //         filter.owarehouse_id = undefined;
    //     }
    // }, [data])
    // let lst = dataSelect.filter(x => (x.state === StatusAssign.STATE_REVOKED || x.state === StatusAssign.STATE_WAITING_ASSIGNMENT))
    const onAssign = () => {
        let soemItemUnReVoke = dataSelect.some(el => el.state == StatusAssign.STATE_WAITING_CARE)
        if (soemItemUnReVoke) {
            Toast(tContact('asign_fail'), 'warning')
            return
        }
        setAssign(true);
    }

    const onRevoke = () => {
        let someItemHasUnAsign = dataSelect.some(el => el.state != StatusAssign.STATE_WAITING_CARE)
        if (someItemHasUnAsign) {
            Toast(tContact('revoke_fail'), 'warning')
            return
        }
        setEviction('eviction')
    }

    const onRequestOffline = () => {
        let someItemHasUnAsign = dataSelect.some(el => el.state != StatusAssign.STATE_WAITING_CARE)
        if (someItemHasUnAsign) {
            Toast(tContact('meet_up_fail'), 'warning')
            return
        }
        setRequestOffline(true)
    }

    let labelButton = tContact('add');
    if (stateAction === "import") {
        labelButton = tContact("import");
    }

    const onToggleAction = () => {
        if (stateAction === "import")
            setImport(!isImport)
        else
            setCreate(!isCreate)
    }



    const onSelectType = (item) => {
        filter.types[0].type = item.key;
        onRefresh();
    }




    if (checkPermissionRole(ROLE.ROLE_TYPE_OWS_SALE_STAFF)) {
        items = items.filter(x => x?.key === StatusFilterContact.assign_date || x?.key === StatusFilterContact.level_transition_date)
    }


    let menuAction = [
        {
            key: '1',
            label: tContact('assign'),
            onClick: onAssign
        },
        {
            key: '3',
            label: tContact('eviction_time'),
            onClick: onRevoke,
        },
        {
            key: '2',
            label: tContact('request_care_offline'),
            onClick: onRequestOffline
        },
    ]

    if (checkPermissionRole(ROLE.ROLE_TYPE_OWS_SALE_STAFF)) {
        menuAction = menuAction.filter(x => x?.key === "2")
    }

    return (
        <div className='h-[52px] px-3 flex justify-between items-center border-b flex-none border-gray-100'>
            <div className='flex flex-row space-x-4 items-center'>
                <div className='text-llg font-medium'>{tContact("contact")}</div>
                {/* <Dropdown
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
                </Dropdown> */}

            </div>
            <div className='flex flex-row space-x-2'>
                <div className="flex flex-row bg-gray-50 items-center px-2 justify-center space-x-3 rounded-md">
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

                {checkPermission(GroupCodeKey.lead_assign)?.find(x => x === PermissionShortKey.assignOne || x === PermissionShortKey.assignBatch) &&
                    dataSelect.length > 0 && (
                        <ButtonAdd
                            menus={menuAction}
                            iconLeft={"addcontact-outline"}
                            label={menuAction[0].label}
                            template='ActionBlueOutline'
                            onClick={menuAction[0].onClick}
                        />
                    )
                }

                {checkPermission(GroupCodeKey.lead)?.find(x => x === PermissionShortKey.add || x === PermissionShortKey.update) && (
                    !isCreate && !isImport &&
                    <ButtonAdd
                        menus={[
                            {
                                key: '1',
                                label: tContact('add'),
                                onClick: () => {
                                    setStateAction("create")
                                    setCreate(true)
                                }
                            },
                            {
                                key: '2',
                                label: tContact('import'),
                                onClick: () => {
                                    setImport(true)
                                    setStateAction("import")
                                }
                            },
                        ]}
                        iconLeft={"add-outline"}
                        label={labelButton}
                        template='ActionBlueOutline'
                        onClick={onToggleAction}
                    />
                )}
            </div>
            {assignContact && (
                <Modal
                    closable={false}
                    open={assignContact !== undefined}
                    style={{ height: 564 }}
                    footer={null}
                    onCancel={() => {
                        setAssign(undefined);
                    }}
                    className='ant-assign-contact'
                >
                    <AssignContactProvider>
                        <ModalAssignContact onCloseModal={setAssign} _listContact={dataSelect}
                            context={props.context}
                        />
                    </AssignContactProvider>
                </Modal>
            )}
            {eviction && (
                <RevokeMultiContactProvider _listContact={dataSelect}>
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
                        <ModalEvictionMultiContact _listContact={dataSelect} onCloseModal={setEviction} template={eviction} />
                    </Modal>
                </RevokeMultiContactProvider>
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
                    <RequestCareOfflineProvider listContact={dataSelect}>
                        <ModalRequestCareOffline onCloseModal={() => setRequestOffline(false)} />
                    </RequestCareOfflineProvider>
                </Modal>
            )}
        </div>
    );
})
