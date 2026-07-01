import classNames from 'classnames';
import { ContactModel, LeadLevelStatus, LevelExtendModel, TrackerModel } from 'core-model';
import { useHookContacts } from 'core-modules';
import { ContactAPI } from 'core-server';
import moment from 'moment';
import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { hideLoading, showLoading } from 'web-common';
import { ButtonBase, IconBase, Toast } from 'web-components';
import { ItemContactView } from '../../components/item-contact-view';

interface IProps {
    onCloseModal: () => void;
    item: ContactModel;
}
export const ModalConvertContactToCustomer = ({ onCloseModal, item }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact');
    const [trackers, setTrackers] = useState<TrackerModel[]>([]);
    const { onRefresh, dataView, onRemoveItemView } = useHookContacts();
    const [reason, setReason] = useState<string>('');
    const getTrackerToLead = useCallback(async () => {
        if (item?.id) {
            let resApi = await ContactAPI.listTrackerOfLead(item?.id)
            if (resApi.Status) {
                let tracker = resApi.Data.data.sort((a, b) => a.sort_order - b.sort_order)
                setTrackers(tracker)
            }
        }
    }, [item])

    useEffect(() => {
        getTrackerToLead();
    }, [item])

    const onSubmit = async () => {
        showLoading();
        let res = await ContactAPI.convertContactToCustomer(item.id, { reason });
        if (res.Status) {
            Toast(res.Message || "", "success");
            onRefresh();
            onCloseModal();
            let itemRemove: ContactModel | undefined = dataView.find(x => String(x.id) === String(item.id))
            if (itemRemove) {
                onRemoveItemView(itemRemove);
            }
        } else {
            Toast(res.Message || "", "error");
        }
        hideLoading();
    }

    const returnActiveLevelId = (levels?: LeadLevelStatus[], id?: number) => {
        let activeID = levels?.find(el => el.is_default == 1)?.id
        if (id) {
            activeID = id
        }
        return activeID
    }


    const itemLevelStatus3 = (item: LevelExtendModel, index, tracker) => {
        let backgroundColor = '';
        let borderWidth = '';
        let borderColor = "transparent";
        let color = '';
        let time = '';
        let activeLevelId = returnActiveLevelId(tracker.tracker?.levels, tracker.current_level?.id)
        let disabled = Boolean(tracker.is_active) == false ? true : false;
        if (activeLevelId == item.id) {
            let listActiveCurrentDate = tracker?.level_histories?.filter((i) => i.to_lead_level_id == activeLevelId);
            if (listActiveCurrentDate && listActiveCurrentDate.length > 0) {
                let theLatestDate = (Math.max(...listActiveCurrentDate.map(e => new Date(e.created_at!).getTime())));
                time = moment(theLatestDate).format('DD/MM/YYYY HH:mm:ss');
            }
        }
        if (activeLevelId != item.id) {
            let listActiveCurrentDate = tracker?.level_histories?.filter((i) => i.to_lead_level_id == item.id);
            if (listActiveCurrentDate && listActiveCurrentDate.length > 0) {
                let theLatestDate = (Math.max(...listActiveCurrentDate.map(e => new Date(e.created_at!).getTime())));
                time = moment(theLatestDate).format('DD/MM/YYYY HH:mm:ss');
            }
        }

        if (!disabled) {
            color = 'black';
            borderWidth = 'border'
            borderColor = 'border-gray-200';
            backgroundColor = 'bg-white';
        }
        if (disabled || item.disabled) {
            color = 'text-gray-500';
            backgroundColor = 'bg-gray-100';
        }
        if (item.id === activeLevelId) {
            color = 'text-blue-600';
            backgroundColor = 'bg-blue-100';
        }
        return <button
            key={index}
            disabled={item.disabled || disabled}
            className={(`flex flex-col rounded items-center justify-center px-2 space-x-[1px]
                ${backgroundColor} ${borderWidth} ${borderColor} ${color}`)}
        >
            <span className="">{item.name}</span>
            <span className="text-xs">
                {time ? time : '--/--/----'}
            </span>
        </button>
    }

    return (
        <div
            className={classNames(
                'relative flex flex-col h-[600px] w-[900px]  rounded',
            )}
        >
            <div className='flex-none h-[52px] w-full'>
                <div className='flex flex-row justify-between items-center h-[52px] w-full border-b-[1px] px-4 border-gray-100'>
                    <div className='flex flex-row items-center space-x-2'>
                        <IconBase icon='warning' size={20} color={Colors.orange[400]} />
                        <span className='text-lxl text-orange-400 font-medium'>{t("convert_to_customer")}</span>
                    </div>
                    <button onClick={() => onCloseModal()}>
                        <IconBase icon='close-outline' size={20} color={Colors.black} />
                    </button>
                </div>
            </div>
            <div className='w-full h-full flex flex-col'>
                <div className='w-full justify-center pt-3 flex items-center'>
                    <div className='border-dashed border rounded border-red-300 bg-red-50 w-[90%] p-3'>
                        <span className='text-red-300'>{t("warning_change_contact")}</span>
                    </div>
                </div>
                <div className='flex-none p-3 space-y-1'>
                    <ItemContactView item={item} template='eviction' className='bg-blue-50 px-[14px] py-[10px]' />
                </div>
                <div className='px-3'>
                    <span className='font-medium'>{t("reason_change")}</span>
                    <textarea
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        className='w-full h-[100px] p-3 border-[1px] focus:outline-none border-gray-100 rounded'
                        placeholder={t("enter_reason_change")!}
                    />
                </div>
                <div className='flex flex-row px-3'>
                    {trackers?.map((el, index) => (
                        <div className="flex flex-col" key={index} >
                            <div className="flex flex-row justify-between items-center">
                                <span className="font-medium">{el.tracker?.name}</span>
                            </div>
                            <div className='w-full flex flex-wrap py-2 gap-x-3 gap-y-2'>
                                {el?.tracker?.levels?.map((tracker, index) =>
                                    <>
                                        {itemLevelStatus3(tracker, index, el)}
                                    </>
                                )}
                            </div>

                        </div>
                    ))}
                </div>
            </div>
            <div className='flex-none h-[52px] w-full'>
                <div className='flex flex-row justify-end items-center h-full w-full space-x-2 px-3  border-t-[1px] border-gray-100'>
                    <ButtonBase size='xs' label={t('button_cancel') || ''} onClick={() => onCloseModal()} />
                    <ButtonBase
                        template='ActionBlue'
                        size='xs'
                        iconLeft='complete'
                        label={t("confirm") || ""}
                        onClick={onSubmit}
                    />
                </div>
            </div>
        </div>
    );
};
