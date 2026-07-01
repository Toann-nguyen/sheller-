import { Dropdown } from 'antd';
import { useActionCall, useCallDataHook, useCareCallContactContext, useContactDetailContext } from 'core-modules';
import { useCoreStores } from 'core-store';
import { observer } from 'mobx-react';
import { useEffect, useReducer, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { getLocalStream } from 'src/based/common/utils/request-permission';
import { PurposeCallContact } from 'src/modules/sale/components/detail-contact/purpose-call-contact';
import { Colors } from 'web-assets';
import { ButtonAdd, IconBase, Toast } from "web-components";

export const BeforeCallContactContainer = observer(() => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'care_call_contact' });
    const [tCall] = useTranslation('call');
    const { onCreateCare, setStep, data, validateStep1, } = useCareCallContactContext();
    const { sessionStore } = useCoreStores()
    const { detail, phoneContactDefault, setPhoneContactDetail } = useContactDetailContext();
    const { makeCall } = useActionCall();
    const { setPhoneActive, phoneActive } = useCallDataHook();
    // const [phones, setPhones] = useState<MenuProps['items']>([]);
    const [, forceUpdate] = useReducer(x => x + 1, 0);

    const [phoneShow, setPhoneShow] = useState<string>();

    useEffect(() => {
        if (detail?.phone_list && detail?.phone_list.length > 0) {
            setPhoneShow(detail.phone_list[0])
        }

    }, [detail?.phone_list])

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

    const dataList2 = [
        {
            id: 1,
            name: "Tư vấn khách mới",
        },
        {
            id: 2,
            name: "Chăm sóc data chưa kết nối",
        },
        {
            id: 3,
            name: "Chăm sóc data tiềm năng"
        },
        {
            id: 4,
            name: "Chăm sóc data đã đặt hẹn"
        },
        {
            id: 5,
            name: "Nhắc lịch"
        },
        {
            id: 6,
            name: "Chăm sóc data đã đặt cọc"
        },
        {
            id: 7,
            name: "Chăm sóc data đã đến cửa"
        },
        {
            id: 8,
            name: "Chăm sóc KH đã làm dịch vụ"
        },
        {
            id: 9,
            name: "Chăm sóc CTV đã ký hợp đồng"
        },
        {
            id: 10,
            name: "Xử lý khiếu nại"
        },
    ]

    const onSelectPhoneFrom = (value) => {
        let result = sessionStore.profile?.call_accounts?.find(x => String(x.id) === String(value));
        setPhoneActive(result);
        forceUpdate()
    }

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
        <div className="w-full h-full pt-3 bg-blue-50">
            <PurposeCallContact
                title={t('purpose') || ''}
                placeholder={t('purpose_placeholder') || ''}
                suggest={t('suggest') || ''}
                dataPurpose={dataList2}
                value={data?.purpose || ''}
                setValue={(value) => {
                    data!.purpose = value
                }}
            />
            {sessionStore.profile?.call_accounts?.length !== 0 ?
                <div className="w-full mt-3 px-3 py-2.5 flex flex-row justify-between items-center border-t border-gray-300">
                    {renderPhones()}
                    {detail?.phone_list && detail?.phone_list?.length > 0 &&
                        <ButtonAdd
                            menus={detail?.phone_list?.filter(x => x !== detail?.phone_list[0])?.map((item) => {
                                return {
                                    label: item,
                                    key: item,
                                    style: {
                                        borderRadius: 0,
                                    }
                                }
                            })}
                            iconLeft={"call-outline"}
                            label={phoneShow}
                            template='ActionBlue'
                            onSelectItem={(key) => {
                                setPhoneShow(key)
                            }}
                            onClick={() => onCall(phoneShow)}
                        />
                    }
                    {(!detail?.phone_list || detail?.phone_list?.length === 0) &&
                        <span className='text-red-400'>{t("emty_phone")}</span>
                    }
                </div>
                :
                <div className="w-full mt-3 px-3 py-2.5 flex flex-row justify-end border-t border-gray-300">
                    <span className='text-red-400'>{t("not_phone_calling")}</span>
                </div>
            }
        </div>
    );
})