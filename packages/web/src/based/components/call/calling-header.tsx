import { mdiMicrophone, mdiMicrophoneOff, mdiVolumeHigh } from "@mdi/js";
import { Icon } from "@mdi/react";
import { Modal } from "antd";
import { CallStatus, useActionCall, useCallDataHook, useStateCall } from 'core-modules';
import { observer } from "mobx-react";
import { useState } from 'react';
import { useTranslation } from "react-i18next";
import { Colors } from 'web-assets';
import { IconBase } from '../common';
import { ModalSettingMic, TemplateDevice } from "./modal-setting-mic/modal-setting-mic";
import './modal-setting-mic/modal-setting-mic.css';

export const CallingHeader = observer(() => {
    const [t, i18n, ready] = useTranslation('call');
    const { status, isMute, timer, toPhone } = useStateCall();
    const { listenerActiveTab, onToggleMicrophone, hangup, } = useActionCall();
    const { toContact, actionState } = useCallDataHook();
    const [listMicrophone, setListMicrophone] = useState<TemplateDevice[]>();
    const [listSpeaker, setListSpeaker] = useState<TemplateDevice[]>();
    const [settingMic, setSettingMic] = useState<boolean>();

    const onActiveContact = () => {
        listenerActiveTab(String(toContact?.id));
    };
    const getListDevice = async () => {
        try {
            await navigator.mediaDevices.getUserMedia({ audio: true, video: true });
            let devices = await navigator.mediaDevices.enumerateDevices();
            let listMicrophone: TemplateDevice[] = [];
            let listSpeaker: TemplateDevice[] = [];
            devices.map((item, index) => {
                if (item.kind == 'audioinput') {
                    let micDevice: TemplateDevice = {
                        deviceId: item.deviceId,
                        groupId: item.groupId,
                        kind: item.kind,
                        label: item.label
                    };
                    listMicrophone.push(micDevice);
                }
                if (item.kind == 'audiooutput') {
                    let speakerDevice: TemplateDevice = {
                        deviceId: item.deviceId,
                        groupId: item.groupId,
                        kind: item.kind,
                        label: item.label
                    };
                    listSpeaker.push(speakerDevice);
                }
            });
            setListSpeaker(listSpeaker);
            setListMicrophone(listMicrophone);
        } catch (error: any) { }
    };
    return (
        <>
            {/* <div>
                <span>{actionState?.isConnected ? "connected" : "not connected"}</span>
            </div> */}
            {status &&
                <>
                    {settingMic && listMicrophone && listSpeaker && (
                        <Modal
                            closable={false}
                            open={settingMic !== undefined}
                            style={{ height: 564 }}
                            footer={null}
                            onCancel={() => {
                                setSettingMic(false);
                            }}
                            className='ant-setting-mic'
                        >
                            <ModalSettingMic
                                onCloseModal={setSettingMic}
                                listMicrophone={listMicrophone}
                                listSpeaker={listSpeaker}
                            />
                        </Modal>
                    )}

                    <button
                        onClick={(e) => onActiveContact()}
                        className='flex flex-row w-[208px] items-center h-[46px] rounded-3xl 
                        flex-none p-[3px] space-x-2 bg-gray-50'
                    >
                        <div className="group2 cursor-auto"
                            onClick={(e) => { e.stopPropagation() }}
                        >
                            <div className=" group2-hover:hidden block ">
                                <div className='w-10 h-10 flex-none flex bg-white rounded-full justify-center items-center'>
                                    <IconBase icon='call' size={'20'} color={Colors.lime[400]} />
                                </div>
                            </div>
                            <div className="group2-hover:block hidden" onClick={() => hangup()}>
                                <div className='w-10 h-10 flex group2-hover:bg-red-100 flex-none bg-white rounded-full justify-center items-center'>
                                    <IconBase icon='end-call' size={'20'} color={Colors.red[400]} />
                                </div>
                            </div>
                        </div>
                        <div className='flex flex-col w-full items-start'>
                            <span className='text-lmd text-gray-900'>{toPhone}</span>
                            <span className='line-clamp-1 text-sm text-gray-700'>{toContact?.fullname}</span>
                        </div>
                        <div className='flex flex-col flex-none pr-3 items-end'>
                            {(status === CallStatus.RINGRING || status === CallStatus.INITIAL || status === CallStatus.CREATED) &&
                                <span className="animate-flicker text-sm">{t("ringring")}</span>
                            }
                            {status === CallStatus.REJECTING &&
                                <span className="animate-flicker text-sm">{t("busy")}</span>
                            }
                            {status === CallStatus.TERMINATED &&
                                <span className="animate-flicker text-sm">{t("end_call")}</span>
                            }
                            {status !== CallStatus.TERMINATED && timer &&
                                <span>{timer}</span>
                            }

                            <div className='flex flex-row space-x-1'>
                                <button onClick={onToggleMicrophone}>
                                    <Icon path={!isMute ? mdiMicrophone : mdiMicrophoneOff} size={'12px'} />
                                </button>
                                <button
                                    onClick={(e) => {
                                        setSettingMic(true);
                                        getListDevice();
                                    }}
                                >
                                    <Icon path={mdiVolumeHigh} size={'12px'} />
                                </button>
                            </div>
                        </div>
                    </button>
                </>
            }
        </>
    )
})