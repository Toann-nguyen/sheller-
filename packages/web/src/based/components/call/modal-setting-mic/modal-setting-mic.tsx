import { Dropdown } from 'antd';
import { observer } from 'mobx-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { ButtonBase, IconBase } from '../../common';
import { MicPreview } from './MicPreview';

interface IProps {
    onCloseModal: (value?: boolean) => void;
    listMicrophone: TemplateDevice[];
    listSpeaker: TemplateDevice[]
}
export interface TemplateDevice {
    deviceId: string;
    groupId: string;
    kind: string;
    label: string;
}
export const ModalSettingMic = observer(({ onCloseModal, listMicrophone, listSpeaker }: IProps) => {
    const [t, i18n, ready] = useTranslation('call');
    const [microphone, setMic] = useState<TemplateDevice>(listMicrophone[0])
    const [speaker, setSpeaker] = useState<TemplateDevice>(listSpeaker[0])
    const [openSelectMic, setOpenSelectMic] = useState<boolean>(false);
    const [openSelectSpeaker, setOpenSelectSpeaker] = useState<boolean>(false);
    return (
        <div className='flex flex-col relative w-[700px] h-[400px] rounded justify-between'>
            <div className='flex-none h-[52px] w-full'>
                <div className='flex flex-row justify-between items-center h-[52px] w-full border-b-[1px] px-4 border-gray-100'>
                    <span className='text-llg text-black font-medium'>{t('setting')}</span>
                    <button onClick={() => onCloseModal(false)}>
                        <IconBase icon='close-outline' size={20} color={Colors.black} />
                    </button>
                </div>
            </div>
            <div className='flex flex-col w-full h-full py-4 pl-6 '>
                <div className='flex flex-col items-start'>
                    <span className='font-semibold mb-[10px]'>Microphone</span>
                    <div className='flex flex-row item-center ju w-full space-x-6'>
                        <div className='flex-none w-1/2 h-[48px]'>
                            {listMicrophone && listMicrophone.length > 0 && (
                                <Dropdown
                                    dropdownRender={() =>
                                        <div className='flex flex-col h-[100px] w-full border-[1px] border-gray-50 shadow bg-white overflow-y-auto'>
                                            {listMicrophone.map((item, index) => (
                                                <div className='flex-none h-8'>
                                                    <button className='flex h-full w-full px-2 py-1 hover:bg-gray-50' onClick={() => {
                                                        setMic(item)
                                                        setOpenSelectMic(false)
                                                    }}>
                                                        {item.label}
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    }
                                    open={openSelectMic}
                                    placement='bottom'
                                    trigger={['click']}
                                    arrow={{ pointAtCenter: true }}
                                    onOpenChange={(value) => setOpenSelectMic(value)}
                                >
                                    <div className='flex flex-row items-center h-full justify-between border-[1px] border-gray-100 rounded px-2 '>
                                        {microphone.label}
                                        <IconBase icon='arrowdown' />
                                    </div>
                                </Dropdown>
                            )}
                        </div>
                        <div className='flex w-full h-full items-center'>
                            {microphone && <MicPreview micId={microphone.deviceId} />}
                        </div>
                    </div>
                </div>
                <div className='flex flex-col items-start mt-6'>
                    <span className='font-semibold mb-[10px]'>{t("sound")}</span>
                    <div className='flex flex-row item-center w-full space-x-6'>
                        <div className='flex-none w-1/2 h-[48px]'>
                            {listSpeaker && listSpeaker.length > 0 && (
                                <Dropdown
                                    dropdownRender={()=>
                                        <div className='flex flex-col h-[100px] w-full border-[1px] border-gray-50 shadow bg-white overflow-y-auto'>
                                            {listSpeaker.map((item, index) => (
                                                <div className='flex-none h-8'>
                                                    <button className='flex h-full w-full px-2 py-1 hover:bg-gray-50' onClick={() => {
                                                        setSpeaker(item)
                                                        setOpenSelectSpeaker(false)
                                                    }}>
                                                        {item.label}
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    }
                                    open={openSelectSpeaker}
                                    placement='bottom'
                                    trigger={['click']}
                                    arrow={{ pointAtCenter: true }}
                                    onOpenChange={(value) => setOpenSelectSpeaker(value)}
                                >
                                    <div className='flex flex-row items-center justify-between border-[1px]  h-full border-gray-100 rounded px-2'>
                                        {speaker.label}
                                        <IconBase icon='arrowdown' />
                                    </div>
                                </Dropdown>
                            )}
                        </div>
                        <div className='flex w-full h-full '>
                        </div>
                    </div>
                </div>
            </div>
            <div className='flex-none h-[52px] w-full'>
                <div className='flex flex-row justify-end items-center h-[52px] w-full border-t-[1px] px-4 border-gray-100'>
                    <ButtonBase label='Cai dat' onClick={() => onCloseModal(false)} size='xs' />
                </div>
            </div>
        </div>
    );
});
