import { Dropdown, MenuProps, Modal, Tooltip } from 'antd';
import classNames from 'classnames';
import { StatusAssign } from 'core-assets';
import { GroupCodeKey, PermissionShortKey, checkPermission } from 'core-common';
import { CustomerModel } from 'core-model';
import { AssignOneCustomerProvider, CreateMeetupProvider, CustomerContextType, useAssignOneCustomersContext } from 'core-modules';
import { useCoreStores } from 'core-store';
import { observer } from 'mobx-react';
import moment from 'moment';
import { useContext, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ModalCreateMeetup } from 'src/modules/sale/containers/modal-create-meetup/modal-create-meetup';
import { Colors } from 'web-assets';
import { ButtonIcon, IconBase } from 'web-components';
import { useStores } from 'web-store';
import { ModalAssignQuickCustomer } from '../../containers/modal-assign-quick/modal-assign-quick-customer';
import { ModalEvictionCustomer } from '../../containers/modal-eviction-customer/modal-eviction-customer';
import { DropdownHistoryAssignCustomer } from './dropdown-history-assign';
import { DropdownHistoryRevokeCustomer } from './dropdown-history-revoke';
interface IProps {
    item: CustomerModel;
    context?: any;
}
export const ItemCustomer = observer(({ item, context }: IProps) => {
    return <AssignOneCustomerProvider customer={item}>
        <Item item={item} context={context} />
    </AssignOneCustomerProvider>
})

export const Item = observer(({ item, context }: IProps) => {
    const divRef = useRef<HTMLDivElement>(null)
    const { setActiveTab, dataView, onViewLayout, activeTab, onActiveActionCare } = useContext(context) as CustomerContextType;
    const [t, i18n, ready] = useTranslation('contact');
    const { cacheStore } = useCoreStores()
    const { uiStore } = useStores();
    let warningTilte: any = undefined;
    if (!item?.email) {
        warningTilte = t('email_not_found');
    }
    if (!item?.phone_number) {
        warningTilte = t('phonenumber_not_found');
    }
    if (!item?.email && !item?.phone_number) {
        warningTilte = t('email_phonenumber_not_found');
    }

    const onAddToLayout = () => {
        onViewLayout(item)
        setActiveTab(String(item.id))
        onActiveActionCare("call", item.id)
    }

    useEffect(() => {
        if (String(activeTab) === String(item.id)) {
            setTimeout(() => {
                divRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
            }, 200)
        }
    }, [activeTab])

    let isHidden = dataView.length > 0;

    let sourceStr;
    if (item.source) {
        let lst = cacheStore.sources.filter(x => item.source.includes(String(x.code)));
        sourceStr = lst.map(x => x.name).join(', ');
    }
    return (
        <div ref={divRef}
            className={classNames('relative flex justify-between  hover:bg-gray-50 group2 pl-10', { "w-[440px] items-start flex-col": isHidden }, { " w-full flex-row": !isHidden },
                { "bg-blue-50": String(activeTab) === String(item.id) })} >
            <div className={classNames('w-full flex ', { "flex-col": isHidden }, { "items-center": !isHidden })}>
                <div className={classNames('flex  relative flex-col py-[10px] space-y-1 ', { "w-full": isHidden }, { "w-1/2": !isHidden })}>
                    {isHidden ?
                        <div className='w-full pr-3 flex flex-col items-start'>
                            <button onClick={onAddToLayout}>
                                <span className='text-left text-llg font-medium text-black '>
                                    {item.fullname}
                                </span>
                            </button>
                            {item.latest_level_update_at &&
                                <span className=' text-md font-normal text-gray-900'>
                                    ({moment(item.latest_level_update_at, 'DD-MM-YYYY HH:mm:ss').format('DD/MM/YYYY')})
                                </span>
                            }
                            {warningTilte && (
                                <div className='items-center text-orange-400 flex'>
                                    <IconBase icon='infor-outline' color={Colors.orange[400]} size='12px' />
                                    <span>{warningTilte}</span>
                                </div>
                            )}
                        </div>
                        :
                        <div className='w-full pr-3 flex flex-row justify-between'>
                            <div className='space-x-1 flex flex-row items-center'>
                                <button onClick={onAddToLayout}>
                                    <span className=' text-llg font-medium text-black '>
                                        {item.fullname}
                                    </span>
                                </button>
                                {item?.latest_level_update_at &&
                                    <span className=' text-md font-normal text-gray-900'>
                                        ({moment(item?.latest_level_update_at, 'DD-MM-YYYY HH:mm:ss').format('DD/MM/YYYY')})
                                    </span>
                                }
                                {warningTilte && (
                                    <div className='items-center text-orange-400 flex'>
                                        <IconBase icon='infor-outline' color={Colors.orange[400]} size='12px' />
                                        <span>{warningTilte}</span>
                                    </div>
                                )}
                            </div>
                            {uiStore.viewSettingCustomer.schedule_a_call_back && item?.callback_at && (
                                <div className='flex items-center space-x-1 text-orange-400'>
                                    <IconBase
                                        icon='callback-outline'
                                        size={16}
                                        color={
                                            moment(item?.callback_at).valueOf() >
                                                moment().valueOf()
                                                ? Colors.blue[600]
                                                : Colors.orange[400]
                                        }
                                    />
                                    <span
                                        className={classNames('font-normal text-md', {
                                            'text-blue-600':
                                                moment(item?.callback_at).valueOf() >
                                                moment().valueOf()
                                        })}
                                    >
                                        {t('recall')}:{' '}
                                        {moment(item?.callback_at).format('HH:mm DD/MM/YYYY')}
                                    </span>
                                </div>
                            )}

                        </div>
                    }
                    {isHidden ?
                        <div className='flex flex-col'>
                            {item?.phone_number && (
                                <div className='flex flex-row items-center space-x-1'>
                                    <IconBase icon='call-outline' size={16} />
                                    <span className='text-lmd'>{item.phone_number}</span>
                                </div>
                            )}
                            {item?.email && (
                                <div className=' flex flex-row  items-center space-x-1'>
                                    <IconBase icon='mail-outline' size={16} />
                                    <Tooltip title={item?.email}>
                                        <span className='truncate text-ellipsis overflow-hidden w-[100px] xxl:w-full xl:w-[150px] '>{item.email}</span>
                                    </Tooltip>
                                </div>
                            )}
                        </div>
                        :
                        <div className='w-full flex flex-row'>
                            <div className=' w-1/2 pr-3 space-y-1'>
                                <div>
                                    <div className='flex space-x-[50px]'>
                                        {item?.phone_number && (
                                            <div className='flex flex-row items-center space-x-1'>
                                                <IconBase icon='call-outline' size={16} />
                                                <span className='text-lmd'>{item?.phone_number}</span>
                                            </div>
                                        )}
                                        {item.email && (
                                            <div className=' flex flex-row  items-center space-x-1'>
                                                <IconBase icon='mail-outline' size={16} />
                                                <Tooltip title={item?.email}>
                                                    <span className='truncate text-ellipsis overflow-hidden w-[100px] xxl:w-full xl:w-[150px] '>{item.email}</span>
                                                </Tooltip>
                                            </div>
                                        )}
                                    </div>
                                    <div className='flex flex-row items-center mb-1 space-x-1'>
                                        <IconBase icon='clock-outline' size={16} />
                                        <span className=''>
                                            {t('created_date')}:{' '}
                                            {moment(item?.created_at).format('DD/MM/YYYY')}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    }

                    {uiStore.viewSettingCustomer.tag && item?.tags && (
                        <div className='flex flex-row space-x-4'>
                            {item?.tags && item?.tags?.map((tag, i) =>
                                <div key={i} className='flex flex-row space-x-1 items-center'>
                                    <IconBase
                                        icon='tag-outline'
                                        size={12}
                                        color={Colors.gray[500]}
                                    />
                                    <span className='font-normal text-xs text-gray-800'>{tag.name}</span>
                                </div>
                            )}
                        </div>
                    )}
                </div>
                {!isHidden &&
                    <div className={isHidden ? ' w-full' : "w-1/2"}>
                        {uiStore.viewSettingCustomer.careBy && item?.assign_to_name &&
                            <div className={classNames('flex flex-row items-center space-x-1')}>
                                {item.state === StatusAssign.STATE_WAITING_CARE &&
                                    <div className='flex flex-row items-center space-x-1'>
                                        <IconBase icon='takecare-outline' size={16} />
                                        <span className=' font-normal text-md text-black'>{item?.assign_to_name}</span>
                                    </div>
                                }
                            </div>
                        }
                        {uiStore.viewSettingCustomer.note && item?.note &&
                            <div className='flex flex-row items-center space-x-[2px] max-w-xs'>
                                <IconBase icon='note-outline' size={16} />
                                <Tooltip title={"123"}>
                                    <span className=' text-xs text-gray-800 line-clamp-1'>{"123"}</span>
                                </Tooltip>
                            </div>
                        }
                        {checkPermission(GroupCodeKey.customer_assign)?.find(x => x === PermissionShortKey.history) && uiStore.viewSettingCustomer.hand_over && item.assign_at && item.assign_at !== "0000-00-00 00:00:00" && (
                            <Dropdown dropdownRender={()=><DropdownHistoryAssignCustomer assign_at={item.assign_at || ''} id={item.id!} />}
                                trigger={["click", "hover"]}
                            >
                                <button className='flex flex-row items-center space-x-1'>
                                    <IconBase icon='clock-outline' size={16} />
                                    <span className='font-normal text-md text-blue-400 underline'>
                                        {t('hand_over_time')}: {moment(item.assign_at).format('DD/MM/YYYY')}
                                    </span>
                                </button>
                            </Dropdown>
                        )}
                        {checkPermission(GroupCodeKey.customer_revoke)?.find(x => x === PermissionShortKey.history) && uiStore.viewSettingCustomer.recall && item.revoked_at && item.revoked_at !== "0000-00-00 00:00:00" && (
                            <Dropdown dropdownRender={()=><DropdownHistoryRevokeCustomer revoked_at={item.revoked_at || ""} id={item.id!} />}
                                trigger={["click", "hover"]}
                            >
                                <button className='flex flex-row items-center space-x-1'>
                                    <IconBase icon='clock-outline' size={16} />
                                    <span className='font-normal text-md text-blue-400 underline'>
                                        {t('eviction_time')}: {moment(item.revoked_at).format('DD/MM/YYYY')}
                                    </span>
                                </button>
                            </Dropdown>

                        )}
                    </div>
                }
            </div>

            <MenuItemCopmonent item={item} context={context} />
        </div >
    );
});
const MenuItemCopmonent = observer(({ item, context }) => {

    const [t, i18n, ready] = useTranslation('contact');
    const { setCreate, setItemUpdate, setActiveTab, dataView, onViewLayout, activeTab, onActiveActionCare } = useContext(context) as CustomerContextType;
    const {
        assignQuick, setAssign,
        eviction, setEviction,
    } = useAssignOneCustomersContext();
    const [showMenu, setShowMenu] = useState<boolean>(false)
    const [createMeetup, setCreateMeetup] = useState<boolean>(false);

    const items: MenuProps['items'] = [
        {
            key: 'eviction',
            label: t('eviction')
        },
        {
            key: 'eviction_assign',
            label: t('eviction_assign')
        }
    ];
    const onAddToLayout = () => {
        onViewLayout(item)
        setActiveTab(String(item.id))
        onActiveActionCare("call", item.id)
    }

    const onSelectEviction = (item) => {
        setEviction(item.key);
    };

    const onActiveCall = () => {
        onAddToLayout();
        onActiveActionCare("call", item.id)
    }

    const onActiveEmail = () => {
        onAddToLayout();
        onActiveActionCare("email", item.id)
    }

    const onEditCustomer = () => {
        console.log(item)
        setItemUpdate(item);
        setCreate(true);
    }
    let isHidden = dataView.length > 0;
    const renderMenuFullLayout = () => {
        return <div className={classNames('flex invisible absolute group2-hover:visible bg-transparent  bottom-0  right-0 items-center',
        )}>
            <ButtonIcon icon='takecare-outline' size='small' />
            <ButtonIcon icon='call-outline' size='small'
                onClick={onActiveCall}
            />
            <ButtonIcon icon='mail-outline' size='small'
                onClick={onActiveEmail}
            />
            {item?.assign_to_name &&
                <Tooltip title={t("meetup")}>
                    <div>
                        <ButtonIcon icon='facetoface' size='small'
                            onClick={() => setCreateMeetup(true)}
                        />
                    </div>
                </Tooltip>
            }
            {(item.state === StatusAssign.STATE_WAITING_ASSIGNMENT || item.state === StatusAssign.STATE_REVOKED) ?
                <Tooltip title={t('hand_over_time')}>
                    <div>
                        <ButtonIcon icon='handover-outline' size='small' onClick={() => setAssign(true)} />
                    </div>
                </Tooltip>
                :
                <Tooltip title={t('eviction_time')}>
                    <Dropdown
                        menu={{
                            items,
                            selectable: true,
                            defaultSelectedKeys: [eviction || 'eviction'],
                            onClick: onSelectEviction
                        }}
                    >
                        <div>
                            <ButtonIcon icon='recover-outline' size='small' />
                        </div>
                    </Dropdown>
                </Tooltip>
            }
            {/* <ButtonIcon icon='filter' size='xxs' /> */}
            <ButtonIcon icon='edit-outline' size='small'
                onClick={onEditCustomer}
            />
            <ButtonIcon icon='more-2' size='small' />
        </div>
    }

    const renderMenuHiddenLayout = () => {
        return <div className={classNames('absolute right-0 flex flex-row items-center rounded-full group2-hover:bg-gray-50', { "bg-white": showMenu })}>
            {showMenu &&
                <div className="flex flex-row">
                    <ButtonIcon icon='takecare-outline' size='small' />
                    <ButtonIcon icon='call-outline' size='small'
                        onClick={onActiveCall}
                    />
                    <ButtonIcon icon='mail-outline' size='small'
                        onClick={onActiveEmail}
                    />

                    {(item.state === StatusAssign.STATE_WAITING_ASSIGNMENT || item.state === StatusAssign.STATE_REVOKED) ?
                        <Tooltip title={t('hand_over_time')}>
                            <div>
                                <ButtonIcon icon='handover-outline' size='small'
                                    onClick={() => setAssign(true)}
                                />
                            </div>
                        </Tooltip>
                        :
                        <Tooltip title={t('eviction_time')}>
                            <Dropdown
                                menu={{
                                    items,
                                    selectable: true,
                                    defaultSelectedKeys: [eviction || 'eviction'],
                                    onClick: onSelectEviction
                                }}
                            >
                                <div>
                                    <ButtonIcon icon='recover-outline' size='small' />
                                </div>
                            </Dropdown>
                        </Tooltip>
                    }
                    {/* <ButtonIcon icon='filter' size='xxs' /> */}
                    <ButtonIcon icon='edit-outline' size='small'
                        onClick={onEditCustomer}
                    />
                </div>
            }
            <ButtonIcon icon='more-2' size='small'
                onClick={() => setShowMenu(!showMenu)}
            />
        </div>
    }

    return <div className='flex justify-end items-end px-2'>
        {isHidden &&
            renderMenuHiddenLayout()
        }
        {!isHidden &&
            renderMenuFullLayout()
        }
        {assignQuick && (
            <Modal
                closable={false}
                open={assignQuick !== undefined}
                style={{ height: 564 }}
                footer={null}
                onCancel={() => {
                    setAssign(false);
                }}
                className='ant-assign-quick-customer'
            >
                <ModalAssignQuickCustomer item={item} onCloseModal={setAssign} />
            </Modal>
        )
        }
        {
            eviction && (
                <Modal
                    closable={false}
                    open={eviction !== undefined}
                    style={{ height: 564 }}
                    footer={null}
                    onCancel={() => {
                        setEviction(eviction);
                    }}
                    className='ant-eviction-customer'
                >
                    <ModalEvictionCustomer item={item} onCloseModal={setEviction} template={eviction} />
                </Modal>
            )
        }
        {createMeetup &&
            <Modal
                closable={false}
                open={createMeetup}
                style={{ height: 600 }}
                footer={null}
                className='ant-eviction'
            >
                <CreateMeetupProvider customer={item}>
                    <ModalCreateMeetup
                        onCloseModal={() => { setCreateMeetup(false) }}
                        customer={item}
                    />
                </CreateMeetupProvider>
            </Modal>
        }
    </div>
})
