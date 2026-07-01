import { Dropdown, Modal, Tooltip } from 'antd';
import classNames from 'classnames';
import { ROLE, StatusAssign } from 'core-assets';
import { GroupCodeKey, PermissionShortKey, checkPermission, checkPermissionRole, formatDateString, sliceText } from 'core-common';
import { ContactModel, GENDER_TYPE, TrackerDetail } from 'core-model';
import { AssignOneContactProvider, ContactsContextType, CreateMeetupProvider, useAssignOneContactsContext } from 'core-modules';
import { useCoreStores } from 'core-store';
import { observer } from 'mobx-react';
import moment from 'moment';
import { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { returnSouceString } from 'web-common';
import { ButtonIcon, IconBase } from 'web-components';
import { useStores } from 'web-store';
import { ModalAssignQuick } from '../containers/modal-assign-quick/modal-assign-quick';
import '../containers/modal-assign-quick/modal-assign-quick.css';
import { ModalConvertContactToCustomer } from '../containers/modal-convert-contact-to-customer/modal-convert-contact-to-customer';
import { ModalCreateMeetup } from '../containers/modal-create-meetup/modal-create-meetup';
import { ModalEvictionContact } from '../containers/modal-eviction-contact/modal-eviction-contact';
import '../containers/modal-eviction-contact/modal-eviction-contact.css';
import { DropdownHistoryAssign } from './dropdown-history-assign';
import { DropdownHistoryRevoke } from './dropdown-history-revoke';
import { ItemContactSmall } from './item-contact-small';
interface IProps {
    item: ContactModel;
    context?: any;
}

export const ItemContact = observer(({ item, context }: IProps) => {
    return <AssignOneContactProvider contact={item}>
        <Item item={item} context={context} />
    </AssignOneContactProvider>
})

const Item = observer(({ item, context }: IProps) => {
    const divRef = useRef<HTMLDivElement>(null)
    const { setActiveTab, dataView, onViewLayout, activeTab, onActiveActionCare } = useContext(context) as ContactsContextType;
    const [t, i18n, ready] = useTranslation('contact');
    const { cacheStore } = useCoreStores()
    const { uiStore } = useStores();


    let warningTilte: any = undefined;
    if (!item.email) {
        warningTilte = t('email_not_found');
    }
    if (!item.phone_number) {
        warningTilte = t('phonenumber_not_found');
    }
    if (!item.email && !item.phone_number) {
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

    const sourceStr = useMemo(() => {
        return returnSouceString(item, cacheStore.sources);
    }, [cacheStore, item])


    const isUnShowAll = useMemo(() => {
        let valueArray = Object.values(uiStore.viewSettingContact);
        return valueArray.every(x => x === false);

    }, [uiStore.viewSettingContact])

    const returnToolTipOverLay = (item: TrackerDetail) => {
        return (
            <div className='p-3 text-lmd flex flex-col gap-3 text-gray-700'>
                <div className='flex flex-row items-center gap-2'>
                    <IconBase icon='tracker-outline' size={16} color={Colors.gray[700]} />
                    <span>{t("level_set")}: {item?.tracker_name}</span>
                </div>
                <div className='flex flex-row items-center gap-2'>
                    <IconBase icon='detail-1' size={16} color={Colors.gray[700]} />
                    <span>{t("current_level")}: {item.current_level?.short_name}</span>
                </div>
            </div>
        )
    }

    // const onRefresh = (res) => {
    //     if (item?.id == res.id) {

    //     }
    // }

    // useEffect(() => {
    //     window.eventEmiter.on('refreshDetail', onRefresh)
    //     return () => {
    //         window.eventEmiter.off('refreshDetail', onRefresh)
    //     }
    // }, []);

    return (
        <div ref={divRef}
            className={classNames('relative flex hover:shadow-md group2 pl-10', { "w-[440px] items-start flex-col": isHidden }, { " w-full flex-row": !isHidden },
                { "bg-blue-50": String(activeTab) === String(item.id) })} >
            {isHidden ?
                <ItemContactSmall
                    item={item} onAddToLayout={onAddToLayout} />
                : (
                    <>
                        <div className={classNames(
                            "flex w-full relative flex-col py-[10px]",
                            { "space-y-1": isUnShowAll },
                        )

                        }>
                            <div className='w-full pr-3 flex flex-row justify-between'>
                                <div className='space-x-1 flex flex-row items-center'>
                                    <button
                                        className='flex flex-row space-x-2 items-center'
                                        onClick={onAddToLayout}>
                                        <span className=' text-llg font-medium text-gray-900 '>
                                            {item.fullname}
                                        </span>
                                        <div>
                                            {item.trackers?.map((el, index) => (
                                                <Tooltip
                                                    key={index}
                                                    color='white'
                                                    overlay={() => returnToolTipOverLay(el)}>
                                                    <span className='text-llg font-medium text-blue-600'>
                                                        {index == 0 && " - "} {el.current_level?.short_name} {index < Number(item.trackers?.length) - 1 && ','}
                                                    </span>
                                                </Tooltip>
                                            ))}
                                        </div>

                                    </button>
                                    {item.latest_level_update_at &&
                                        <span className=' text-md font-normal text-gray-900'>
                                            ({moment(item.latest_level_update_at).format('DD/MM/YYYY')})
                                        </span>
                                    }
                                    {warningTilte && (
                                        <div className='items-center text-orange-400 flex'>
                                            <IconBase icon='infor-outline' color={Colors.orange[400]} size='12px' />
                                            <span>{warningTilte}</span>
                                        </div>
                                    )}
                                </div>
                                <div className='flex flex-row items-center gap-2'>
                                    {item.callback_at && uiStore.viewSettingContact.schedule_a_call_back && (
                                        <div className={
                                            classNames("flex items-center space-x-1 ",
                                                { "text-orange-400 ": moment(item.callback_at).valueOf() < moment().valueOf() },
                                                { "text-blue-600": moment(item.callback_at).valueOf() > moment().valueOf() }
                                            )
                                        }>
                                            <IconBase
                                                icon='callback-outline'
                                                size={16}
                                                color={
                                                    moment(item.callback_at).valueOf() >
                                                        moment().valueOf()
                                                        ? Colors.blue[600]
                                                        : Colors.orange[400]
                                                }
                                            />
                                            <span
                                                className={classNames('font-normal text-md', {
                                                    'text-blue-600':
                                                        moment(item.callback_at).valueOf() >
                                                        moment().valueOf()
                                                })}
                                            >
                                                {t('recall')}:{' '}
                                                {formatDateString(item.callback_at)}
                                            </span>
                                        </div>
                                    )}
                                    {isUnShowAll && <div className='invisible group2-hover:visible'>
                                        <MoreDropdown item={item} context={context} />
                                    </div>}
                                </div>
                            </div>
                            <div className='w-full flex flex-row'>
                                <div className=' w-1/2 flex flex-col text-lmd gap-1.5'>
                                    {uiStore.viewSettingContact.phone && item.phone_number && (
                                        <div className='flex flex-row items-center space-x-1'>
                                            <IconBase icon='call-outline' size={16} />
                                            <span className='text-lmd text-gray-700'>{item.phone_number}</span>
                                        </div>
                                    )}
                                    {uiStore.viewSettingContact.email && item.email && (
                                        <div className=' flex flex-row  items-center space-x-1'>
                                            <IconBase icon='mail-outline' size={16} />
                                            <span className='text-gray-700 truncate text-ellipsis overflow-hidden w-[100px] xxl:w-full xl:w-[150px] '>{item.email}</span>
                                        </div>
                                    )}
                                    {uiStore.viewSettingContact.address && item.default_address && (
                                        <div className=' flex flex-row  items-center space-x-1'>
                                            <IconBase icon='location-outline' size={16} />
                                            <span className='text-gray-700'>{item.default_address?.address} {item.default_address?.ward} {item.default_address?.district} {item.default_address?.province}</span>
                                        </div>
                                    )}
                                    <div className='flex flex-row items-center gap-4'>
                                        {uiStore.viewSettingContact.birthDay && item.dob && (
                                            <div className={classNames("inline-flex flex-row text-gray-500 items-center space-x-1",
                                                { "bg-orange-400 text-white p-0.5": moment(item.dob).format("DD/MM") === moment().format("DD/MM") }
                                            )}>
                                                <IconBase
                                                    color={moment(item.dob).format("DD/MM") === moment().format("DD/MM") ? Colors.white : Colors.gray[500]}
                                                    icon='birthday-outline' size={16} />
                                                <span className=''>{t("birthday")}: {moment(item.dob).format("DD/MM/YYYY")}</span>
                                            </div>
                                        )}
                                        {(uiStore.viewSettingContact.gender ||
                                            uiStore.viewSettingContact.age
                                        ) && Boolean(item.gender) && (
                                                <div className='flex flex-row'>
                                                    {uiStore.viewSettingContact.gender && (
                                                        <div className='flex flex-row mr-7 space-x-1 items-center'>
                                                            <IconBase
                                                                icon='gender-outline'
                                                                size={12}
                                                                color={Colors.gray[500]}
                                                            />
                                                            <span className='font-normal text-gray-500'>
                                                                {t('gender')}:{' '}
                                                                {item.gender === GENDER_TYPE.FEAMALE && t('female')}
                                                                {item.gender === GENDER_TYPE.MALE && t('male')}
                                                                {item.gender === GENDER_TYPE.OTHER && t('other')}
                                                            </span>
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                    </div>
                                    {uiStore.viewSettingContact.place_of_residence && item.living_in && (
                                        <div className='flex flex-row space-x-1 items-center'>
                                            <IconBase
                                                icon='location-outline'
                                                size={16}
                                                color={Colors.gray[500]}
                                            />
                                            <span className='font-normal text-lmd text-gray-500'>
                                                {t('living_in')}: {item.living_in == "vn" ? "Việt Nam" : "Nước ngoài"}
                                            </span>
                                        </div>
                                    )}

                                    {uiStore.viewSettingContact.social_network && (item.acc_facebook_link || item.acc_line_link || item.acc_zalo_link) && (
                                        <div className='flex flex-row items-center space-x-[10px]'>
                                            <div className='flex flex-row items-center space-x-1'>
                                                <IconBase icon='social-outline' size={12} color={undefined} />
                                                <span className='text-lmd text-gray-800'>{t('social_network')}:</span>
                                            </div>
                                            <div className='flex flex-row items-center space-x-3'>
                                                {item.acc_facebook_link &&
                                                    <IconBase icon='facebook-outline' size={16} color={undefined} />
                                                }
                                                {item.acc_line_link &&
                                                    <IconBase icon='line-outline' size={16} color={undefined} />
                                                }
                                                {item.acc_zalo_link &&
                                                    <IconBase icon='zalo-outline' size={14} color={undefined} />
                                                }
                                            </div>
                                        </div>
                                    )}
                                </div>
                                <div className=' w-1/2 text-lmd flex flex-col gap-1.5 text-gray-700'>
                                    {uiStore.viewSettingContact.careBy && item?.care_by && item.state === StatusAssign.STATE_WAITING_CARE &&
                                        <div className='flex flex-row items-center space-x-1'>
                                            <IconBase icon='takecare-outline' size={16} />
                                            <span className=' font-medium text-llg text-gray-700'>{item?.care_by?.fullname}</span>
                                        </div>
                                    }
                                    <div className='flex flex-row gap-5 items-center'>
                                        {uiStore.viewSettingContact.number_of_calls && <div className='flex flex-row items-center space-x-1'>
                                            <IconBase icon='call-outline' size={16} />
                                            <div className='flex flex-row items-center'>
                                                <span className='text-lmd text-blue-600 font-medium'><span>{item.call_count?.success}/</span></span>
                                                <span className='text-lmd text-gray-700'><span>{item.call_count?.total}</span></span>
                                            </div>
                                        </div>}
                                        {uiStore.viewSettingContact.email && <div className='flex flex-row items-center space-x-1'>
                                            <IconBase icon='mail-outline' size={16} />
                                            <div className='flex flex-row items-center'>
                                                <span className='text-lmd text-blue-600 font-medium'><span>{item.email_count?.success}/</span></span>
                                                <span className='text-lmd text-gray-700'><span>{item.email_count?.total}</span></span>
                                            </div>
                                        </div>}
                                    </div>
                                    {uiStore.viewSettingContact.number_of_mail && <div className='flex flex-row items-center space-x-1'>
                                        <IconBase icon='detail-3' size={16} color={Colors.gray[500]} />
                                        <span className='text-gray-500'>
                                            {t('created_date')}:{' '}
                                            {formatDateString(item.created_at)}
                                        </span>
                                    </div>}
                                    {item.latest_care_at && uiStore.viewSettingContact.after_care && (
                                        <div className='flex flex-row items-center space-x-1'>
                                            <IconBase icon='lastupdate-outline' size={16} color={Colors.gray[500]} />
                                            <span className='font-normal text-gray-500'>
                                                {t('last_time')}:{' '}
                                                {formatDateString(item.latest_care_at)}
                                            </span>
                                        </div>
                                    )}
                                    {checkPermission(GroupCodeKey.lead_assign)?.find(x => x === PermissionShortKey.history) && uiStore.viewSettingContact.hand_over && item.assign_at && item.assign_at !== "0000-00-00 00:00:00" && (
                                        <div>
                                            <Dropdown dropdownRender={() => <DropdownHistoryAssign asignAt={item.assign_at} id={item.id!} />}
                                                trigger={["click", "hover"]}
                                            >
                                                <button className='flex flex-row items-center space-x-1'>
                                                    <IconBase icon='clock-outline' size={16} color={Colors.gray[500]} />
                                                    <span className='text-gray-500 hover:text-blue-400'>
                                                        {t('hand_over_time')}: {formatDateString(item.assign_at)}
                                                    </span>
                                                </button>
                                            </Dropdown>
                                        </div>
                                    )}
                                    {checkPermission(GroupCodeKey.lead_revoke)?.find(x => x === PermissionShortKey.history) && uiStore.viewSettingContact.recall && item.revoked_at && item.revoked_at !== "0000-00-00 00:00:00" && (
                                        <div>
                                            <Dropdown dropdownRender={() => <DropdownHistoryRevoke revokeAt={item.revoked_at} id={item.id!} />}
                                                trigger={["click", "hover"]}
                                            >
                                                <button className='flex flex-row items-center space-x-1'>
                                                    <IconBase icon='clock-outline' size={16} color={Colors.gray[500]} />
                                                    <span className='text-gray-500 hover:text-blue-400'>
                                                        {t('eviction_time')}: {formatDateString(item.revoked_at)}
                                                    </span>
                                                </button>
                                            </Dropdown>
                                        </div>

                                    )}
                                </div>
                                <div className=' w-1/2 text-lmd flex flex-col gap-1.5 text-gray-700'>
                                    {uiStore.viewSettingContact.note && item?.note_count > 0 && <>
                                        <div className='flex flex-row space-x-2 '>
                                            <div className='relative'>
                                                <div className='absolute -left-2 -top-2 border border-blue-600 w-[18px] h-[18px] flex justify-center items-center rounded-full'>
                                                    <span className='text-blue-600 font-medium text-lxs leading-[12px]'>{item.note_count}</span>
                                                </div>
                                                <IconBase icon='note-outline' size={16} color={Colors.gray[700]} />
                                            </div>
                                            <span className=''>Note</span>
                                        </div>
                                        <div className='flex flex-row space-x-2 pl-10'>
                                            <Tooltip
                                                color="white"
                                                title={<>
                                                    <div className="text-gray-700">
                                                        {item.note}
                                                    </div>
                                                </>
                                                }
                                            >
                                                {item.note && <li>{sliceText(item.note || "", 40)}</li>}
                                            </Tooltip>
                                        </div>
                                    </>}
                                    {/* {(uiStore.viewSettingContact.depot || uiStore.viewSettingContact.tag) && (
                                        <>
                                            {uiStore.viewSettingContact.depot && item.owarehouse && (
                                                <div className='flex flex-row space-x-1 items-center'>
                                                    <IconBase icon='database' size={16} color={Colors.gray[500]} />
                                                    <span className='font-normal text-gray-500'>{t("contact")}: {item.owarehouse.name}</span>
                                                </div>
                                            )}
                                        </>
                                    )} */}
                                    {(item.source && item.source.length > 0 && sourceStr) && uiStore.viewSettingContact.source && (
                                        <div className='flex flex-row space-x-1 items-center '>
                                            <IconBase
                                                icon='source-outline'
                                                size={16}
                                                color={Colors.gray[500]}
                                            />
                                            <span className='font-normal text-gray-500'>
                                                {t('source')}: {sourceStr}
                                            </span>
                                        </div>
                                    )}
                                    {item.channel && uiStore.viewSettingContact.channel && (
                                        <div className='flex flex-row space-x-1 items-center'>
                                            <IconBase
                                                icon='channel-outline'
                                                size={16}
                                                color={Colors.gray[500]}
                                            />
                                            <span className='font-normal text-gray-500'>
                                                {t('contact_channel')}: {item?.channel}
                                            </span>
                                        </div>
                                    )}
                                    {item.created_by_name && uiStore.viewSettingContact.created_by_name && (
                                        <div className='flex flex-row space-x-1 items-center '>
                                            <IconBase
                                                icon='profile-outline'
                                                size={16}
                                                color={Colors.gray[500]}
                                            />
                                            <span className='font-normal text-gray-500'>
                                                {t('created_by_name')}: {item.created_by_name}
                                            </span>
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className='w-full flex flex-row justify-between'>
                                {uiStore.viewSettingContact.tag && item?.tags && (
                                    <div className='flex flex-row space-x-4 items-center flex-1'>
                                        {item?.tags && item?.tags?.length > 0 && item?.tags?.slice(0, 2).map((tag, i) =>
                                            <div key={i} className='flex flex-row space-x-1 items-center'>
                                                <IconBase
                                                    icon='tag-outline'
                                                    size={12}
                                                    color={tag.color}
                                                />
                                                <span style={{ color: tag.color }} className='font-normal text-gray-500'>{tag.name}</span>
                                            </div>
                                        )}
                                        {item?.tags && item?.tags?.length >= 3 &&
                                            <Tooltip
                                                color='white'
                                                overlay={() =>
                                                    <div className='flex flex-col gap-1 '>
                                                        {item.tags.slice(2).map((tag, i) =>
                                                            <div key={i} className='flex flex-row space-x-1 items-center'>
                                                                <IconBase
                                                                    icon='tag-outline'
                                                                    size={12}
                                                                    color={tag.color}
                                                                />
                                                                <span style={{ color: tag.color }} className='font-normal'>{tag.name}</span>
                                                            </div>
                                                        )}
                                                    </div>
                                                }>
                                                <span className='text-blue-400 '>({item.tags.length - 2} {"more"})</span>
                                            </Tooltip>
                                        }
                                    </div>
                                )}
                                <MenuItemCopmonent item={item} context={context} />
                            </div>
                        </div>
                    </>
                )
            }
            {isHidden && <MenuItemCopmonent item={item} context={context} />}

        </div >
    );
});


const MenuItemCopmonent = ({ item, context }) => {
    const [t, i18n, ready] = useTranslation('contact');
    const { setActiveTab, dataView, onViewLayout, onActiveActionCare } = useContext(context) as ContactsContextType;

    const [showMenu, setShowMenu] = useState<boolean>(false)
    const [createMeetup, setCreateMeetup] = useState<boolean>(false)

    const onAddToLayout = () => {
        onViewLayout(item)
        setActiveTab(String(item.id))
        onActiveActionCare("call", item.id)
    }

    const onActiveCall = () => {
        onAddToLayout();
        onActiveActionCare("call", item.id)
    }

    const onActiveEmail = () => {
        onAddToLayout();
        onActiveActionCare("email", item.id)
    }

    const onActiveCart = () => {
        onAddToLayout();
        onActiveActionCare("cart", item.id)
    }

    let isHidden = dataView.length > 0;

    const renderMenuFullLayout = () => {
        return <div className={classNames('bg-white rounded-lg shadow-xs border border-gray-100 absolute right-0 bottom-0 flex flex-1 justify-end invisible group2-hover:visible ',
        )}>
            <Tooltip title={t('call')}>
                <div>
                    <ButtonIcon icon='call-outline' size='small'
                        onClick={onActiveCall}
                    />
                </div>
            </Tooltip>
            <Tooltip title={"Email"}>
                <div>
                    <ButtonIcon icon='mail-outline' size='small'
                        onClick={onActiveEmail}
                    />
                </div>
            </Tooltip>
            <Tooltip title={t('cart')}>
                <div>
                    <ButtonIcon icon='cart-outline' size='small'
                        onClick={onActiveCart}
                    />
                </div>
            </Tooltip>

            {item.care_by &&
                <Tooltip title={t("meetup")}>
                    <div>
                        <ButtonIcon icon='facetoface' size='small'
                            onClick={() => setCreateMeetup(true)}
                        />
                    </div>
                </Tooltip>
            }
            <MoreDropdown size='small' item={item} context={context} />
        </div>
    }

    const renderMenuHiddenLayout = () => {
        return <>
            <div className={classNames('absolute right-0  bottom-0 shadow-md flex flex-1 justify-end invisible group2-hover:visible bg-white rounded-lg border border-gray-100 ',
            )}>
                <Tooltip title={t('call')}>
                    <div>
                        <ButtonIcon icon='call-outline' size='small'
                            onClick={onActiveCall}
                        />
                    </div>
                </Tooltip>
                <Tooltip title={"Email"}>
                    <div>
                        <ButtonIcon icon='mail-outline' size='small'
                            onClick={onActiveEmail}
                        />
                    </div>
                </Tooltip>
                <Tooltip title={t('cart')}>
                    <div>
                        <ButtonIcon icon='cart-outline' size='small'
                            onClick={onActiveCart}
                        />
                    </div>
                </Tooltip>

                {item.care_by &&
                    <Tooltip title={t("meetup")}>
                        <div>
                            <ButtonIcon icon='facetoface' size='small'
                                onClick={() => setCreateMeetup(true)}
                            />
                        </div>
                    </Tooltip>
                }
                <MoreDropdown size='small' item={item} context={context} />
            </div>
        </>
    }

    return <>
        {isHidden &&
            renderMenuHiddenLayout()
        }
        {!isHidden &&
            renderMenuFullLayout()
        }
        {<Modal
            closable={false}
            open={createMeetup}
            style={{ height: 600 }}
            footer={null}
            className='ant-eviction'
        >
            <CreateMeetupProvider contact={item}>
                <ModalCreateMeetup
                    onCloseModal={() => { setCreateMeetup(false) }}
                    contact={item}
                />
            </CreateMeetupProvider>
        </Modal>
        }
    </>
}




const MoreDropdown = observer(({ item, context, size = 'xs' }) => {
    const [t, i18n, ready] = useTranslation('contact');
    const { setCreate, setItemUpdate } = useContext(context) as ContactsContextType;
    const {
        assignQuick, setAssign,
        eviction, setEviction,
    } = useAssignOneContactsContext();
    const [isConvert, setConvert] = useState<boolean>(false)

    const onSelectEviction = (key) => {
        setEviction(key);
    };

    const onEditContact = () => {
        setItemUpdate(item);
        setCreate(true);
    }

    const sizeVaraint = {
        xs: 'h-7 w-7',
        small: 'h-10 w-10',
    }

    let items = [
        {
            icon: <IconBase icon='edit-outline' size={16} color={Colors.gray[500]} />,
            key: 'edit',
            label: t('edit'),
            style: { borderBottomWidth: 1, borderRadius: 0 },
            onClick: onEditContact,
            disabled: checkPermission(GroupCodeKey.lead)?.find(x => x === PermissionShortKey.update) == undefined
        },
        {
            icon: <IconBase icon='contacttocustomer-outline' size={16} color={Colors.gray[500]} />,
            key: 'convert_to_customer',
            label: t('convert_to_customer'),
            style: {
                borderBottomWidth: 1, borderRadius: 0
            },
            onClick: () => { setConvert(true) },
        },
        {
            icon: <IconBase icon='handover-outline' size={16} color={Colors.gray[500]} />,
            key: 'hand_over_time',
            label: t('hand_over_time'),
            style: { borderRadius: 0 },
            onClick: () => { setAssign(true) },
            disabled: checkPermission(GroupCodeKey.lead_assign)?.find(x => x === PermissionShortKey.assignOne || x === PermissionShortKey.assignBatch) == undefined || !(item.state === StatusAssign.STATE_WAITING_ASSIGNMENT || item.state === StatusAssign.STATE_REVOKED)
        },
        {
            icon: <IconBase icon='recover-outline' size={16} color={Colors.gray[500]} />,
            key: 'eviction_time',
            label: t('eviction_time'),
            style: { borderRadius: 0 },
            onClick: () => onSelectEviction("eviction"),
            disabled: checkPermission(GroupCodeKey.lead_revoke)?.find(x => x === PermissionShortKey.revoke || x === PermissionShortKey.revokeAndAssign) == undefined || item.state === StatusAssign.STATE_WAITING_ASSIGNMENT || item.state === StatusAssign.STATE_REVOKED

        },
        {
            icon: <IconBase icon='recover-outline' size={16} color={Colors.gray[500]} />,
            key: 'eviction_assign',
            label: t('eviction_assign'),
            style: { borderRadius: 0 },
            onClick: () => onSelectEviction("eviction_assign"),
            disabled: checkPermission(GroupCodeKey.lead_revoke)?.find(x => x === PermissionShortKey.revoke || x === PermissionShortKey.revokeAndAssign) == undefined || item.state === StatusAssign.STATE_WAITING_ASSIGNMENT || item.state === StatusAssign.STATE_REVOKED
        }
    ]

    if (checkPermissionRole(ROLE.ROLE_TYPE_ADMIN) || checkPermissionRole(ROLE.ROLE_TYPE_OWS_SALE_MANAGER)) {
        items = items
    } else {
        items = items.filter(x => x.key == 'edit' || x.key == 'convert_to_customer')
    }

    return <>
        <Dropdown
            trigger={['click']}
            menu={{
                items: items
            }}
        >
            <button className={classNames(
                "hover:bg-gray-100 rounded-full flex items-center justify-center",
                sizeVaraint[size]
            )}>
                <IconBase icon='more-2' size={16} />
            </button>
        </Dropdown >

        {assignQuick && (
            <Modal
                closable={false}
                open={assignQuick}
                style={{ height: 564 }}
                footer={null}
                onCancel={() => {
                    setAssign(false);
                }}
                className='ant-assign-quick'
            >

                <ModalAssignQuick item={item} onCloseModal={setAssign} />
            </Modal>
        )}
        {eviction && (
            <Modal
                closable={false}
                open={!!eviction}
                style={{ height: 564 }}
                footer={null}
                onCancel={() => {
                    setEviction(eviction);
                }}
                className='ant-eviction'
            >
                <ModalEvictionContact item={item} onCloseModal={setEviction} template={eviction} />
            </Modal>
        )}
        {isConvert && (
            <Modal
                closable={false}
                open={!!isConvert}
                style={{ height: 564 }}
                footer={null}
                onCancel={() => {
                    setConvert(false);
                }}
                className='ant-eviction'
            >
                <ModalConvertContactToCustomer item={item} onCloseModal={() => setConvert(false)} />
            </Modal>
        )}
    </>
})

