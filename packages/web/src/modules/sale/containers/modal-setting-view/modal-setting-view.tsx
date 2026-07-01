import { Modal } from 'antd';
import { ViewSettingContactModel } from 'core-model';
import { ContactsContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ButtonBase, CheckBox, IconBase } from 'web-components';
import { useStores } from 'web-store';
import ItemContactViewSetting from '../../components/item-contact-view-setting';

import './modal-setting-view.css';
interface IProps {
    context: any;
}
export const ModalSettingView = observer(({ context }: IProps) => {
    const { isSetting, setShowSetting } = useContext(context) as ContactsContextType;
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'modal_setting_view' });
    const [stateSetting, setStateSetting] = useState<ViewSettingContactModel>(new ViewSettingContactModel());
    const [isSelectAll, setIsSelectAll] = useState<boolean>();
    const { uiStore } = useStores();
    useEffect(() => {
        if (
            stateSetting.after_care &&
            stateSetting.age &&
            stateSetting.channel &&
            stateSetting.depot &&
            stateSetting.gender &&
            stateSetting.hand_over &&
            stateSetting.number_of_calls &&
            stateSetting.number_of_mail &&
            stateSetting.place_of_residence &&
            stateSetting.recall &&
            stateSetting.schedule_a_call_back &&
            stateSetting.social_network &&
            stateSetting.source &&
            stateSetting.tag &&
            stateSetting.careBy &&
            stateSetting.note &&
            stateSetting.phone &&
            stateSetting.address &&
            stateSetting.created_at &&
            stateSetting.email &&
            stateSetting.created_by_name
        ) setIsSelectAll(true)
        else setIsSelectAll(false)
        setStateSetting(uiStore.viewSettingContact);
    }, [uiStore.viewSettingContact, isSetting]);
    const onSubmit = () => {
        uiStore.viewSettingContact = stateSetting;
        setShowSetting(false);
    };
    const onSelectAll = () => {
        let selectAll = new ViewSettingContactModel();
        selectAll.setTrueAll();
        setStateSetting(selectAll);
        setIsSelectAll(true)
    };
    const onRemoveAll = () => {
        let selectAll = new ViewSettingContactModel();
        selectAll.setFalseAll();
        setStateSetting(selectAll);
        setIsSelectAll(false)
    };
    return (
        <Modal className='modal-setting-view' closable={false} open={isSetting} footer={null}>
            <div className='w-full h-[600px] flex flex-col static'>
                <div className='w-full flex flex-row p-4 justify-between items-baseline border-b border-gray-100'>
                    <span className='font-medium text-llg'>{t('display_settings')}</span>
                    <button onClick={() => setShowSetting(false)} className='flex justify-center items-center'>
                        <IconBase icon='close-outline' size={20} />
                    </button>
                </div>
                <div className='w-full flex flex-col'>
                    <div className='w-full grid grid-cols-4 pt-4 pl-4 mb-3 border-b border-gray-100'>
                        <CheckBox
                            size={"xs"}
                            primary
                            checked={stateSetting.phone}
                            label={t('phone')!}
                            onChange={() => (stateSetting.phone = !stateSetting.phone)}
                        />
                        <CheckBox
                            size={"xs"}
                            primary
                            checked={stateSetting.email}
                            label={t('email')!}
                            onChange={() => (stateSetting.email = !stateSetting.email)}
                        />
                        <CheckBox
                            size={"xs"}
                            primary
                            checked={stateSetting.source}
                            label={t('source')!}
                            onChange={() => (stateSetting.source = !stateSetting.source)}
                        />
                        <CheckBox
                            size={"xs"}
                            primary
                            checked={stateSetting.tag}
                            label={t('tag')!}
                            onChange={() => (stateSetting.tag = !stateSetting.tag)}
                        />
                        <CheckBox
                            size={"xs"}
                            primary
                            checked={stateSetting.place_of_residence}
                            label={t('place_of_residence')!}
                            onChange={() => (stateSetting.place_of_residence = !stateSetting.place_of_residence)}
                        />
                        <CheckBox
                            size={"xs"}
                            primary
                            checked={stateSetting.schedule_a_call_back}
                            label={t('schedule_a_call_back')!}
                            onChange={() => (stateSetting.schedule_a_call_back = !stateSetting.schedule_a_call_back)}
                        />
                        <CheckBox
                            size={"xs"}
                            primary
                            checked={stateSetting.channel}
                            label={t('channel')!}
                            onChange={() => (stateSetting.channel = !stateSetting.channel)}
                        />
                        <CheckBox
                            size={"xs"}
                            primary
                            checked={stateSetting.gender}
                            label={t('gender')!}
                            onChange={() => (stateSetting.gender = !stateSetting.gender)}
                        />
                        <CheckBox
                            size={"xs"}
                            primary
                            checked={stateSetting.social_network}
                            label={t('social_network')!}
                            onChange={() => (stateSetting.social_network = !stateSetting.social_network)}
                        />
                        <CheckBox
                            size={"xs"}
                            primary
                            checked={stateSetting.number_of_calls}
                            label={t('number_of_calls')!}
                            onChange={() => (stateSetting.number_of_calls = !stateSetting.number_of_calls)}
                        />
                        <CheckBox
                            size={"xs"}
                            primary
                            checked={stateSetting.depot}
                            label={t('depot')!}
                            onChange={() => (stateSetting.depot = !stateSetting.depot)}
                        />
                        <CheckBox
                            size={"xs"}
                            primary
                            checked={stateSetting.address}
                            label={t('address')!}
                            onChange={() => (stateSetting.address = !stateSetting.address)}
                        />
                        <CheckBox
                            size={"xs"}
                            primary
                            checked={stateSetting.after_care}
                            label={t('after_care')!}
                            onChange={() => (stateSetting.after_care = !stateSetting.after_care)}
                        />
                        <CheckBox
                            size={"xs"}
                            primary
                            checked={stateSetting.number_of_mail}
                            label={t('number_of_mail')!}
                            onChange={() => (stateSetting.number_of_mail = !stateSetting.number_of_mail)}
                        />
                        <CheckBox
                            size={"xs"}
                            primary
                            checked={stateSetting.hand_over}
                            label={t('hand_over')!}
                            onChange={() => (stateSetting.hand_over = !stateSetting.hand_over)}
                        />
                        <CheckBox
                            size={"xs"}
                            primary
                            checked={stateSetting.recall}
                            label={t('recall')!}
                            onChange={() => (stateSetting.recall = !stateSetting.recall)}
                        />
                        <CheckBox
                            size={"xs"}
                            primary
                            checked={stateSetting.note}
                            label={t('note')!}
                            onChange={() => (stateSetting.note = !stateSetting.note)}
                        />
                        <CheckBox
                            size={"xs"}
                            primary
                            checked={stateSetting.careBy}
                            label={t('care_by')!}
                            onChange={() => (stateSetting.careBy = !stateSetting.careBy)}
                        />
                        <CheckBox
                            size={"xs"}
                            primary
                            checked={stateSetting.birthDay}
                            label={t('birthday')!}
                            onChange={() => (stateSetting.birthDay = !stateSetting.birthDay)}
                        />
                        <CheckBox
                            size={"xs"}
                            primary
                            checked={stateSetting.created_at}
                            label={t('production')!}
                            onChange={() => (stateSetting.created_at = !stateSetting.created_at)}
                        />
                        <CheckBox
                            size={"xs"}
                            primary
                            checked={stateSetting.created_by_name}
                            label={t('created_by_name')!}
                            onChange={() => (stateSetting.created_by_name = !stateSetting.created_by_name)}
                        />
                    </div>
                    <div className='px-4 mb-3 flex flex-row justify-between'>
                        <span className='font-medium text-llg'>{t('preview')}</span>
                        {isSelectAll ? (
                            <button onClick={onRemoveAll}>
                                <span className='underline text-md font-normal text-blue-400'>{t('remove_all')}</span>
                            </button>
                        ) : (
                            <button onClick={onSelectAll}>
                                <span className='underline text-md font-normal text-blue-400'>{t('select_all')}</span>
                            </button>
                        )}
                    </div>
                    <div className=''>
                        <ItemContactViewSetting stateSetting={stateSetting} />
                    </div>
                </div>
                <div className=' w-full absolute bottom-0 space-x-2 py-2.5 px-3 flex flex-row justify-end items-center border-t border-gray-100'>
                    <ButtonBase
                        label={t('cancel')!}
                        onClick={() => {
                            setShowSetting(false);
                        }}
                        template='ActionBase'
                    />
                    <ButtonBase
                        iconLeft='complete'
                        label={t('save')!} onClick={onSubmit} template='ActionBlue' />
                </div>
            </div>
        </Modal>
    );
});
