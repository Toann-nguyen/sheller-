import { SEND_STATUS_CODE } from "core-model";
import { useCreateAccountAgencyContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ButtonBase, IconBase } from "web-components";
import { SelectCompanyContainer } from "../select-company-container";
import { OTPInput } from "./otp-input";

export const AutomaticSystemLink = observer(() => {


    const [t] = useTranslation('distribution-account-agency')
    const { data, onValidate,
         onSendOresId, onSendCode, handleResendCode
    } = useCreateAccountAgencyContext();

    const onSelectCompany = (item: any) => {
        data.distributor_become = item;
    }


    const handleConfirm = () => {
        if (!data.distributor_become?.id) {
            return;
        }
        data.setIsSubmitting(true);
        data.setSendStatus(null);
        onSendOresId();
    }

    return (
        <div className="m-3 p-3 border rounded-sm">
            <span className="text-gray-700 text-llg font-medium">{t('automatic_system_link')}</span>
            <div className="flex gap-2 ml-7">
                <span className="text-gray-900">{t('ores_id')}</span>
                <div className="flex flex-col mr-3 justify-end">
                    <div className="focus:outline-none border-gray-200 rounded-sm">
                        <SelectCompanyContainer
                            onChangeKeyword={(value) => {
                                if (data.distributor_become) {
                                    data.distributor_become.id = Number(value); // Chuyển đổi sang number nếu cần
                                }
                            }}
                            name={data.distributor_become?.id?.toString() ?? ''}
                            onSelect={onSelectCompany}
                            placeholder={t("enter_code") || ''}
                        />
                    </div>
                    <span className="text-gray-700">{t('enter_unit_become_distribution')}</span>
                    {data?.err_ores_id && <span className="text-red-300 text-lxs">{t(data?.err_ores_id)}</span>}
                </div>
                {!data.isSubmitting ? (
                    <ButtonBase
                        label={t('send_confirmation') || ''}
                        size='xs'
                        onClick={() => handleConfirm()}
                        template='ActionBlueOutline'
                        className="rounded-sm"
                        iconLeft='send-outline'
                    />
                ) : (
                    !data.isSendOresId ? (
                        <>
                            <ButtonBase
                                label={t('checking') || ''}
                                size='xs'
                                onClick={() => {
                                    onValidate();
                                }}
                                template='ActionOrangeOutline'
                                className="rounded-sm"
                                iconLeft='loading-outline'
                            />

                            <ButtonBase
                                label={t('cancel') || ''}
                                size='xs'
                                onClick={() => data.setIsSubmitting(false)}
                                template='ActionBase'
                                className="rounded-sm"
                            />
                        </>
                    ) : (
                        data.sendStatus === SEND_STATUS_CODE.SUCCESS ? (
                            <div className="px-2 h-7 gap-1 rounded-full bg-green-50 flex flex-row items-center">
                                <IconBase icon='done-outline' size='16' color='green' />
                                <span className='text-lmd text-green-500'>{t('sent_code')}</span>
                            </div>
                        ) : data.sendStatus === SEND_STATUS_CODE.ERROR ? (
                            <div className="flex gap-4 items-center">
                                <div className="px-2 h-7 gap-1 rounded-full bg-red-50 flex flex-row items-center">
                                    <IconBase icon='close-outline' size='16' color='red' />
                                    <span className='text-lmd text-red-300'>{t('failed_code')}</span>
                                </div>
                                <span className="text-blue-400 cursor-pointer"
                                    onClick={handleResendCode}>{t('resend_code')}</span>
                            </div>
                        ) : null
                    )
                )}
            </div>
            {
                ( data.sendStatus == SEND_STATUS_CODE.WROND_CODE || data.sendStatus == null) && data.isSendOresId ?  (
                    <div className="flex gap-2 ml-[6px]">
                        <span className="text-gray-900">{t('confirmation_code')}</span>
                        <OTPInput
                            length={6}
                            onSendCode={onSendCode!} />
                    </div>

                ) : null
            }
        </div>
    )
})