import { Dropdown } from 'antd';
import { useActionCall, useCallDataHook, useCareCallCustomerContext, useContactDetailContext } from 'core-modules';
import { useCoreStores } from 'core-store';
import { observer } from 'mobx-react';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { getLocalStream } from 'src/based/common/utils/request-permission';
import { PurposeCallContact } from 'src/modules/sale/components/detail-contact/purpose-call-contact';
import { Colors } from 'web-assets';
import { ButtonAdd, IconBase, Toast } from "web-components";

export const BeforeCallCustomerContainer = observer(() => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'care_call_contact' });
    const [tCall] = useTranslation('call');
    const { onCreateCare, setStep, data, validateStep1, } = useCareCallCustomerContext();
    const { sessionStore } = useCoreStores()
    const { detail, phoneContactDefault, setPhoneContactDetail } = useContactDetailContext();
    const { makeCall } = useActionCall();
    const { setPhoneActive, phoneActive } = useCallDataHook();

    const dataList = [
        {
            id: 1,
            name: t('care_call_periodic'),
        },
        {
            id: 2,
            name: t('care_call_contact'),
        },
        {
            id: 3,
            name: t('notification_call'),
        },
        {
            id: 4,
            name: t('care_call_periodic1'),
        },
        {
            id: 5,
            name: t('care_call_periodic2'),
        },
        {
            id: 6,
            name: t('care_call_periodic3'),
        },
        {
            id: 7,
            name: t('care_call_periodic4'),
        },
        {
            id: 8,
            name: t('care_call_periodic5'),
        },
    ]

    const dataPhones = useMemo(() => {
        let dataPhones: any = [];
        if (detail?.phone_list && detail?.phone_list.length > 0) {
            let newPhoneList = detail?.phone_list?.map(x => {
                return {
                    key: x,
                    label: x,
                }
            })
            dataPhones = [...dataPhones, ...newPhoneList]
        }
        if (detail?.phone_default) {
            let checkExit = dataPhones.find(x => x.key === detail?.phone_default)
            if (!checkExit) {
                dataPhones = [...dataPhones, {
                    key: detail?.phone_default,
                    label: detail?.phone_default,
                }]
            }
        }

        return dataPhones
    }, [detail?.phone_list, detail?.phone_default])

    // if (detail?.phone_number) {
    //     dataPhones = [...dataPhones, {
    //         key: detail?.phone_number,
    //         label: detail?.phone_number,
    //     }]
    // }
    // if (detail?.phone_number2) {
    //     dataPhones = [...dataPhones, {
    //         key: detail?.phone_number2,
    //         label: detail?.phone_number2,
    //     }]
    // }
    // if (detail?.phone_number3) {
    //     dataPhones = [...dataPhones, {
    //         key: detail?.phone_number3,
    //         label: detail?.phone_number3,
    //     }]
    // }



    const onSelectPhoneFrom = (value) => {
        let result = sessionStore.profile?.call_accounts?.find(x => String(x.id) === String(value));
        setPhoneActive(result);
    }

    // useEffect(() => {
    //     if (status === CallStatus.RINGRING) {
    //         setStep(2)
    //     }
    //     if (CallStatus.TERMINATED === status || CallStatus.REJECTING === status) {
    //         setStep(3)
    //     }
    // }, [status])


    const onCall = async (phone) => {
        const validate = await validateStep1();
        if (!validate.status) {
            Toast(t(validate.message!), "error")
            return;
        }

        if (phone) {
            const res = await getLocalStream();
            if (res === "success") {
                let resCall = await makeCall(phone, detail)
                if (resCall.status) {
                    onCreateCare()
                } else {
                    Toast(tCall(resCall.message || ""), 'error')
                }

            } else {
                Toast(tCall('error_microphone'), 'error')
            }
        }
    }

    const renderPhones = () => {
        let phoneShow = sessionStore.profile?.call_accounts?.find(x => String(phoneActive?.id) === String(x.id))
        return <Dropdown
            menu={{
                items: sessionStore.profile?.call_accounts ? sessionStore.profile?.call_accounts?.map((item) => {
                    return {
                        label: `${item.phone_number} - ${item.username}`,
                        key: String(item.id),
                        style: {
                            borderRadius: 0,
                        }
                    } as any
                }) : [],
                selectedKeys: [String(phoneActive?.id)],
                onClick: (e) => onSelectPhoneFrom(e.key),
                style: {
                    borderRadius: 0,
                    padding: 0,
                }
            }}
        >
            <button>
                <span className='text-gray-500'>{t("call_from")}: {phoneShow?.phone_number} - {phoneShow?.username}</span>
                <IconBase icon='arrowdown' size={16} color={Colors.gray[500]} />
            </button>
        </Dropdown >
    }


    return (
        <div className="w-full h-full pt-3">
            <PurposeCallContact
                title={t('purpose') || ''}
                placeholder={t('purpose_placeholder') || ''}
                suggest={t('suggest') || ''}
                dataPurpose={dataList}
                value={data?.purpose || ''}
                setValue={(value) => {
                    data!.purpose = value
                }}
            />

            <div className="w-full mt-3 px-3 py-2.5 grid justify-items-end border-t border-gray-100">
                {sessionStore.profile?.call_accounts?.length !== 0 ?
                    <div className="w-full mt-3 px-3 py-2.5 flex flex-row justify-between border-t border-gray-300">
                        {renderPhones()}
                        {phoneContactDefault ? <ButtonAdd
                            menus={dataPhones}
                            iconLeft={"call-outline"}
                            label={phoneContactDefault}
                            template='ActionBlue'
                            onSelectItem={(key) => {
                                setPhoneContactDetail(key)
                                onCall(key)
                            }}
                            onClick={() => onCall(phoneContactDefault)}
                        />
                            :
                            <div className="w-full mt-3 px-3 py-2.5 flex flex-row justify-end border-t border-gray-300">
                                <span className='text-red-400'>{t("emty_phone")}</span>
                            </div>}
                    </div>
                    :
                    <div className="w-full mt-3 px-3 py-2.5 flex flex-row justify-end border-t border-gray-300">
                        <span className='text-red-400'>{t("not_phone_calling")}</span>
                    </div>
                }
                {/* <ButtonAdd
                    menus={dataPhones}
                    iconLeft={"call-outline"}
                    label={phoneContactDefault}
                    template='ActionBlue'
                    onSelectItem={(key) => setPhoneContactDetail(key)}
                    onClick={onCall}
                /> */}

            </div>
        </div>
    );
})