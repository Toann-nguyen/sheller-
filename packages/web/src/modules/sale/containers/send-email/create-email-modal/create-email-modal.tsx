import { USING_TYPE } from 'core-model';
import { useSendEmailContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { ButtonBase, IconBase, InputCKediter, RadioGroup, Toast } from 'web-components';
import './style.css';

export const CreateTemplateEmail = observer(({ onCloseModal }) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'template_email' });
    const { dataEmail, isValidate, onSubmit, setItemUpdate, onClear, itemUpdate, } = useSendEmailContext();

    const onClose = () => {
        onCloseModal(false);
        onClear();
        setItemUpdate(undefined!);
    }
    const onSubmitData = async () => {
        if (!isValidate()) return;
        let res = await onSubmit();
        if (res.status) {
            onClose();
            Toast(t(res.message!), "success");
        } else {
            Toast(res.message!, "error");
        }
    }


    return (
        <div className=' flex flex-col w-full'>
            <div className=" border-b p-4 flex flex-row  justify-between">
                <span className=' font-medium text-llg'> {itemUpdate ? t("update_email_template") : t("add_email_template")}  </span>
                <button onClick={() => onCloseModal(false)} >
                    <IconBase icon='close-outline' size='20px' />
                </button>
            </div>
            <div className="p-4 ">
                <div className=' flex flex-row'>
                    <span className=' whitespace-nowrap w-[70px] text-end '>{t("name")}:</span>
                    <div className=' pr-3 flex flex-col w-full'>
                        <input
                            value={dataEmail?.name}
                            onChange={(e) => { dataEmail!.name = e.target.value }}
                            type='text'
                            placeholder={t("enter_name")!}
                            className=' focus:outline-none w-full border-b focus:border-gray-400 ml-2' />
                        {dataEmail?.err_name && <span className=' text-red-400 text-sm'>{t("error_enter_name")}</span>}
                    </div>
                </div>
                <div className=' flex flex-row mt-4'>
                    <span className=' whitespace-nowrap w-[70px] text-end '>{t("code")}:</span>
                    <div className=' flex flex-col w-full pr-3'>
                        <input
                            value={dataEmail?.template_code}
                            onChange={(e) => { dataEmail!.template_code = e.target.value }}
                            type='text'
                            placeholder={t("enter_code")!}
                            className=' focus:outline-none w-full border-b focus:border-gray-400 ml-2' />
                        {dataEmail?.err_code && <span className='text-red-400 text-sm'>{t("error_enter_code")}</span>}
                    </div>
                </div>
                <div className=" flex flex-row mt-4 items-center">
                    <span className="text-lmd  w-[65px] text-end">{t("useing")}:</span>
                    <RadioGroup
                        primary
                        value={dataEmail?.used_for_entity}
                        onChange={(value) => dataEmail!.used_for_entity = value}
                        data={[
                            { label: t("contact"), value: USING_TYPE.CONTACT },
                            { label: t("customer"), value: USING_TYPE.CUSTOMER },
                            { label: t("agency"), value: USING_TYPE.AGENCY },
                        ]} />
                </div>
                <div className=' flex flex-row mt-4'>
                    <span className=' whitespace-nowrap w-[70px] text-end '>{t("title")}:</span>
                    <div className=' flex flex-col w-full pr-3'>
                        <input
                            value={dataEmail?.template_subject}
                            onChange={(e) => { dataEmail!.template_subject = e.target.value }}
                            type='text'
                            placeholder={t("enter_title")!}
                            className=' focus:outline-none w-full border-b focus:border-gray-400 ml-2' />
                        {dataEmail?.err_title && <span className=' text-red-400 text-sm'>{t("error_enter_title")}</span>}
                    </div>
                </div>

                <div className=' flex flex-col mt-4'>
                    <span className=' whitespace-nowrap w-[70px] text-end '>{t("content")}:</span>
                    <div className=' pt-3 h-[300px] ml-[70px]'>
                        <InputCKediter
                            onChange={(e) => { dataEmail!.template_text = e }}
                            value={dataEmail!.template_text && dataEmail!.template_text} />
                        {dataEmail?.errTemplateText && <span className=' text-red-400 text-sm'>{t("error_enter_content")}</span>}
                    </div>
                </div>
            </div>
            <div className=' flex flex-row justify-end p-4 space-x-2'>
                <ButtonBase onClick={() => onClose()} label={t("close")!} size='xs' />
                <ButtonBase onClick={() => onSubmitData()}
                    iconLeft='complete' label={t("apply")!} size='xs' template='ActionBlue' />
            </div>
        </div>
    )
})
