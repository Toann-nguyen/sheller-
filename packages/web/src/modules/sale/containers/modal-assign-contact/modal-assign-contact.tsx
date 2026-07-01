import { mdiCircleSmall } from '@mdi/js';
import { Icon } from '@mdi/react';
import { Spin, Tooltip } from 'antd';
import classNames from 'classnames';
import { ContactModel, IUser } from 'core-model';
import { ContactsContextType, useAssignContactsContext } from 'core-modules';
import { ASSIGN_ACTION } from "core-server";
import { observer } from 'mobx-react';
import { useCallback, useContext, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { DropdownSelectContact } from 'src/based/containers/dropdown-select-contacts';
import { Colors } from 'web-assets';
import { ButtonBase, IconBase, RadioGroup, Toast } from 'web-components';
import { SelectEmployeeContainer3 } from 'web-container';

interface IProps {
    onCloseModal: (value?: boolean) => void;
    _listContact: ContactModel[];
    context?: any;
}
export const ModalAssignContact = observer(({ onCloseModal, _listContact, context }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'modal_assign_contact' });
    const [isLoading, setIsLoading] = useState(false);
    const {
        data,
        onTrialAssignBatch,
        onSubmitAssignBatch,
        onChangeListSalesSelected,
    } = useAssignContactsContext();
    const { onRefresh } = useContext(context) as ContactsContextType;

    let dataConfig = [
        { value: 'equally', label: t('radio_item_1') },
        { value: 'special', label: t('radio_item_2') },
        { value: 'handle', label: t('radio_item_3') },
    ];
    useEffect(() => {
        data!.contacts = _listContact;
    }, [_listContact]);
    const onDeleteContact = (item: ContactModel) => {
        if (!data?.contacts) return;
        data!.contacts = data!.contacts!.filter((x) => x != item)
        if (data!.contacts.length == 0) onCloseModal(undefined);
    };
    const onAddContact = (item: ContactModel) => {
        if (!data?.contacts) return;
        data!.contacts = [...data.contacts, item];
        if (data!.showResult === ASSIGN_ACTION.TRIAL) {
            data!.showResult = ASSIGN_ACTION.TRIAL_AGAIN;
        }
    };
    const onDeleteSale = (item: IUser) => {
        if (!data?.sales) return;
        data!.sales = data!.sales!.filter((x) => x != item)
        data!.employeeSelectedID = item.id;
        if (data!.showResult === ASSIGN_ACTION.TRIAL) {
            data!.showResult = ASSIGN_ACTION.TRIAL_AGAIN;
        }
    };

    const onChangeMethod = useCallback((value) => {
        if (value == "special") {
            data!.minimum = undefined;
            data!.maximum = undefined;
        }
        if (value == "special") {

        }
        data!.method = value;
        if (data!.showResult === ASSIGN_ACTION.TRIAL) {
            data!.showResult = ASSIGN_ACTION.TRIAL_AGAIN;
        }
    }, [])

    const onChangeMinimum = useCallback((e) => {
        data!.minimum = e.target.value;

        if (!data?.maximum || data?.maximum < data.minimum!) {
            data!.maximum = data!.minimum;
        }
        if (data!.showResult === ASSIGN_ACTION.TRIAL) {
            data!.showResult = ASSIGN_ACTION.TRIAL_AGAIN;
        }
    }, [])
    const onChangeMaximum = useCallback((e) => {
        data!.maximum = e.target.value;
        if (data!.showResult === ASSIGN_ACTION.TRIAL) {
            data!.showResult = ASSIGN_ACTION.TRIAL_AGAIN;
        }
    }, [])

    const onTrialAssign = async () => {
        const res = await onTrialAssignBatch();
        if (!res.status) {
            Toast(t(res.message!), "error")
        }
    }

    const onSubmit = async () => {
        setIsLoading(true)
        const res = await onSubmitAssignBatch();
        if (!res.status) {
            Toast(res.message || t("assign_batch_failed"), "error")
        } else {
            onCloseModal(undefined)
            Toast(res.message || t("assign_batch_success"), "success")
            onRefresh();
        }
        setIsLoading(false)
    }

    return (
        <div className='flex flex-col rounded justify-between'>
            <div className='flex-none h-[52px] w-full'>
                <div className='flex flex-row justify-between items-center h-full w-full border-b-[1px] px-4 border-gray-100'>
                    <span className='text-llg text-gray-700 font-medium'>{t('title')}</span>
                    <button onClick={() => { onCloseModal(undefined) }}>
                        <IconBase icon='close-outline' size={20} color={Colors.black} />
                    </button>
                </div>
            </div>
            <div className='flex-none h-10 w-full'>
                <div className='flex flex-row items-center h-full w-full px-4'>
                    <IconBase icon='profile-outline' size={14} color={Colors.gray[900]} />
                    <span className='ml-1 text-lmd text-gray-700'>
                        {t('info_1')} {data?.contacts!.length} {t('info_2')}
                    </span>
                    {data?.showFullContact && (
                        <button className='ml-1 text-lmd text-blue-400' onClick={() => data!.showFullContact = false}>
                            {t('less')}
                        </button>
                    )}
                    {!data?.showFullContact && (
                        <button className='ml-1 text-lmd text-blue-400' onClick={() => data!.showFullContact = true}>
                            {t('more')}
                        </button>
                    )}
                </div>
            </div>
            <div className='flex-none h-[456px] w-full'>
                <div className='flex flex-row w-full h-full'>
                    {data?.showFullContact && (
                        <div className='flex-none h-full w-[240px]'>
                            <div className='flex flex-col w-full h-full'>
                                <div className='flex-none h-10 bg-gray-50 w-full '>
                                    <div className='flex w-full h-full items-center px-4'>
                                        <span className='text-llg text-gray-900 font-medium'>
                                            {t('contact_selected')} ({data?.contacts!.length})
                                        </span>
                                    </div>
                                </div>
                                <div className='relative flex flex-col w-full h-full overflow-y-auto border-r-[1px] border-gray-100'>
                                    {data?.contacts &&
                                        data.contacts.map((item, index) => (
                                            <div className='flex-none h-10 w-full'>
                                                <div
                                                    className={classNames('pl-4 pr-2 flex flex-row h-full w-full items-center justify-between border-b border-gray-100')}
                                                >
                                                    <Tooltip title={`${item.fullname}`}>
                                                        <span
                                                            className='text-lmd text-gray-700 font-medium line-clamp-1'
                                                            style={{ wordBreak: 'break-all' }}
                                                        >
                                                            {item.fullname}
                                                        </span>
                                                    </Tooltip>
                                                    <button
                                                        className='text-gray-300 hover:text-red-300 h-7 w-7 rounded-full hover:bg-gray-100'
                                                        onClick={() => onDeleteContact(item)}
                                                        disabled={data?.showResult === ASSIGN_ACTION.TRIAL}
                                                    >
                                                        <IconBase
                                                            icon='delete-outline'
                                                            size={16}
                                                            color='currentColor'
                                                        />
                                                    </button>
                                                </div>
                                            </div>
                                        ))
                                    }
                                    <div className="w-full px-4 py-2.5">
                                        <DropdownSelectContact onSelect={onAddContact}
                                            exclude_ids={data?.contacts?.map((x) => x.id).join(',')}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                    <div
                        className={classNames(
                            'flex-none h-full',
                            { 'w-[420px]': data?.showFullContact },
                            { 'w-[500px]': !data?.showFullContact }
                        )}
                    >
                        <div className='flex-none h-[154px] w-full'>
                            <div className='flex-none h-10 bg-gray-50 w-full'>
                                <div className='flex w-full h-full justify-between items-center px-4'>
                                    <span className='text-llg text-gray-900 font-medium'>{t('content')}</span>
                                </div>
                            </div>
                            <div className='flex flex-col w-full h-[114px] px-4 py-2.5'>
                                <div className='flex flex-row items-center space-x-1'>
                                    <RadioGroup
                                        data={dataConfig}
                                        value={data?.method}
                                        onChange={(value) => onChangeMethod(value)}
                                        size='medium'
                                        primary={true}
                                    />
                                </div>
                                {data?.method != "handle" ?
                                    <div className='flex flex-col pl-[38px]'>
                                        <div className={classNames("flex flex-row items-center mb-1", {
                                            "text-gray-300": data?.method == 'special'
                                        })}>
                                            <Icon path={mdiCircleSmall} size={1} className='-mb-1' color={"currentColor"} />
                                            <div className="flex items-end">
                                                <span className={classNames('text-lmd min-w-[60px]',
                                                    { "text-gray-400": data?.method == 'special' },
                                                    { "text-red-400": data?.errMinimum }
                                                )}>{t('content_4')}</span>
                                                <input
                                                    disabled={data?.method == 'special'}
                                                    min={0}
                                                    value={data?.minimum}
                                                    onChange={onChangeMinimum}
                                                    className={classNames(`focus:outline-none bg-transparent focus:ring-2 
                                            focus:ring-transparent text-lmd mr-3 px-1
                                            border-b-[1px] border-gray-100 focus:border-blue-300
                                            h-5 w-[60px] hover:none`,
                                                        { "border-red-400": data?.errMinimum })}
                                                />
                                                <span className={classNames('text-lmd',
                                                    { "text-gray-300": data?.method == 'special' },
                                                    { "text-gray-700": data?.method !== 'special' }
                                                )}>{t('content_6')}</span>
                                            </div>
                                        </div>
                                        <div className={classNames('flex flex-row items-center',
                                            { "text-gray-300": data?.method == 'special' }
                                        )}>
                                            <Icon path={mdiCircleSmall} size={1} className='-mb-1' color={"currentColor"} />
                                            <div className="flex items-end">
                                                <span className={classNames('text-lmd min-w-[60px]',
                                                    { "text-gray-300": data?.method == 'special' },
                                                    { "text-red-400": data?.errMaximum },
                                                    { "test-gray-700": data?.method !== 'special' }
                                                )}>{t('content_5')}</span>
                                                <input
                                                    disabled={data?.method == 'special'}
                                                    value={data?.maximum}
                                                    min={0}
                                                    onChange={onChangeMaximum}
                                                    className={classNames(`focus:outline-none bg-transparent focus:ring-2 
                                            focus:ring-transparent text-gray-700 text-lmd mr-3 px-1
                                            border-b-[1px] border-gray-100 focus:border-blue-300
                                            h-5 w-[60px] hover:none`,
                                                        { "border-red-400": data?.errMaximum })}
                                                />
                                                <span className={classNames('text-lmd',
                                                    { "text-gray-300": data?.method == 'special' },
                                                    { "test-gray-700": data?.method !== 'special' }
                                                )}>{t('content_6')}</span>
                                            </div>
                                        </div>
                                    </div>
                                    :
                                    <span className='pl-8 pr-4 font-normal text-lmd mb-1'>{t('handle_desc')}</span>
                                }
                                <div className='flex flex-row items-center space-x-1 text-lmd text-orange-400 mt-1.5 px-1.5'>
                                    <IconBase icon='warning' size={16} color={"currentColor"} />
                                    <span>{t('content_3')}</span>
                                </div>
                            </div>
                        </div>
                        <div className='flex-none w-full h-[300px]'>
                            <SelectEmployeeContainer3
                                selectMulti
                                type='contact'
                                title={t('sales_user')}
                                callbackSelectedList={onChangeListSalesSelected}
                                method={data?.method}
                                assignAction={data?.showResult}
                                setAssignAction={(value) => data!.showResult = value}
                                employeeSelectedID={data?.employeeSelectedID}
                                setEmployeeSelectedID={(value) => data!.employeeSelectedID = value}
                            />
                        </div>
                    </div>
                    <div
                        className={classNames(
                            'flex-none h-full',
                            { 'w-[240px]': data?.showFullContact },
                            { 'w-[400px]': !data?.showFullContact }
                        )}
                    >
                        <div className='flex-none h-10 bg-gray-50 w-full'>
                            <div className='flex w-full h-full justify-between items-center px-4'>
                                <span className='text-llg text-gray-900 font-medium'>{t('result_assign')}</span>
                            </div>
                        </div>
                        <div className='flex-none h-[416px] w-full'>
                            {(data?.showResult === ASSIGN_ACTION.NOTHING || data?.sales?.length === 0) && (
                                <div className='flex w-full h-full px-6 items-center justify-center text-center border-l-[1px] border-gray-100 '>
                                    <span className='w-[185px] text-md text-gray-500'>{t('content_7')}</span>
                                </div>
                            )}
                            {(data?.showResult !== ASSIGN_ACTION.NOTHING && data?.sales?.length! > 0) && (
                                <div className='flex flex-col w-full h-full border-l-[1px] border-gray-100 overflow-y-auto '>
                                    {data?.sales && data?.sales.map((item, index) => (
                                        <div className='flex-none h-10 w-full'>
                                            <div
                                                className={classNames(
                                                    'pl-4 pr-2 space-x-2 flex flex-row h-full w-full items-center justify-between border-b-[1px] border-gray-100')}
                                            >
                                                <Tooltip title={`${item.fullname} (${item.username})`}>
                                                    <div
                                                        className='flex flex-col line-clamp-1 flex-wrap  '
                                                        style={{ wordBreak: 'break-all' }}
                                                    >
                                                        <span className='text-lmd text-gray-700 font-medium line-clamp-1 '>
                                                            {item.fullname}
                                                        </span>
                                                        <span className='text-xs text-gray-700 '>
                                                            ({item.username})
                                                        </span>
                                                    </div>
                                                </Tooltip>
                                                <div className='flex items-center justify-end space-x-4'>
                                                    {data?.showResult === ASSIGN_ACTION.TRIAL &&
                                                        <span className='text-md text-gray-700 float-right'>{item.qty_assign}</span>
                                                    }
                                                    <button
                                                        className='text-gray-300 hover:text-red-300 h-7 w-7 rounded-full hover:bg-gray-100'
                                                        onClick={() => onDeleteSale(item)}
                                                    >
                                                        <IconBase
                                                            icon='delete-outline'
                                                            size={16}
                                                            color='currentColor'
                                                        />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
            <div className='flex-none h-[52px] w-full'>
                <div className='flex flex-row justify-end items-center h-full w-full space-x-2 px-3  border-t-[1px] border-gray-100'>
                    <ButtonBase size='xs'
                        label={t('button_cancel') || ''} onClick={() => onCloseModal(undefined)} />
                    {(data?.showResult === ASSIGN_ACTION.TRIAL_AGAIN || data?.showResult === ASSIGN_ACTION.NOTHING) && (
                        <ButtonBase
                            template='ActionBlue'
                            size='xs'
                            label={(t('button_assign') || '')}
                            onClick={onTrialAssign}
                        // disabled={data?.method == 'special' ? true : false}
                        />
                    )}
                    {(data?.showResult === ASSIGN_ACTION.TRIAL) && (
                        <>
                            <ButtonBase
                                template='ActionBlueOutline'
                                size='xs'
                                label={t('button_export') || ''}
                                onClick={() => { }}
                            />
                            <ButtonBase
                                template='ActionBlue'
                                size='xs'
                                label={t('button_save_assign') || ''}
                                onClick={onSubmit}
                            />
                        </>
                    )}
                </div>
            </div>
            {isLoading &&
                <div className="min-w-[440px] w-full h-full opacity-100 absolute left-0 right-0 bottom-0 top-0 z-50
                                flex justify-center items-center flex-col"
                    style={{ backgroundColor: "rgba(255,255,255,0.5)" }}
                >
                    <Spin />
                    <span>Loading...</span>
                </div>
            }
        </div>
    );
});
