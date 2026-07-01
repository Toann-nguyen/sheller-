import { Modal } from 'antd';
import { EmailTemplateModel, ListTemplateEmailProvider, useContactDetailContext } from 'core-modules';
import { AddvanceSettingAPI } from 'core-server';
import parse from 'html-react-parser';
import { observer } from 'mobx-react';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { hideLoading, showLoading } from 'web-common';
import { ButtonBase, IconBase } from 'web-components';
import TemplateEmail from '../../components/template-email';
import './modal-template-email.css';

interface IProps {
    isShowTemplateEmail: boolean;
    onHideTemplateEmail: () => void;
    onSetTemplate: (value: EmailTemplateModel) => void
}

const ModalTemplateEmail = observer(({ isShowTemplateEmail, onHideTemplateEmail, onSetTemplate }: IProps) => {
    const [emailTemplateState, setEmailTemplateState] = useState<EmailTemplateModel>();
    const { detail } = useContactDetailContext();
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'modal_template_email' });

    const onAddItem = (item: EmailTemplateModel) => {
        setEmailTemplateState(item);
    };

    const handleSelectEmailTemplate = async (item: EmailTemplateModel) => {
        let params = {
            "template_id": item.id,
            "lead_id": detail?.id
        }
        showLoading()
        let res = await AddvanceSettingAPI.replaceEmailTemplate(params);
        if(res.Status) {
            onSetTemplate(res.Data.data)
        }
        hideLoading()
    }

    const provider = useMemo(() => {
        let p = new ListTemplateEmailProvider();
        return p;
    }, []);
    useEffect(() => {
        provider.setFilter({ page: 1, pageSize: 100 });
        provider.refreshData();
    }, [provider]);

    return (
        <Modal className='modal-template-email' closable={false} footer={null} open={isShowTemplateEmail}>
            <div className='h-[454px]'>
                <div className='w-full p-4 flex flex-row justify-between border-b border-gray-100'>
                    <span className=' font-medium text-llg'>{t('choose_an_email_template')}</span>
                    <button onClick={onHideTemplateEmail}>
                        <IconBase icon='close-outline' size={20} />
                    </button>
                </div>
                <div className='w-full h-[350px] flex flex-row  min-h-0'>
                    <div className='w-[400px] border-r  min-h-0 border-gray-200 '>
                        <div className='px-4 h-10 flex-none flex flex-row items-center bg-blue-50'>
                            <span className='font-medium text-lmd'>
                                {t('email_template_list')} ({provider.data.length})
                            </span>
                        </div>
                        <div className='flex flex-col  h-[310px]  overflow-y-auto'>
                            {provider.data.map((item, index) => (
                                <TemplateEmail key={index} item={item} onAddItem={onAddItem} />
                            ))}
                        </div>
                    </div>
                    <div className='w-[500px] h-full'>
                        <div className='px-4 h-10 flex-none flex flex-row items-center bg-blue-50'>
                            <span className='font-medium text-lmd'>{t('preview')}</span>
                        </div>
                        {emailTemplateState ? (
                            <div className='py-2 px-3 h-[310px] overflow-y-auto'>
                                <span className='font-normal text-md h-[312px]'>
                                    {parse(emailTemplateState.template_text!)}
                                </span>
                            </div>
                        ) : (
                            <div className='py-2 px-3 h-[312px] flex justify-center items-center'>
                                <span className='font-normal text-lxs text-gray-500'>{t('not_selected_template')}</span>
                            </div>
                        )}
                    </div>
                </div>
                <div className='w-full flex justify-end border-t border-gray-100 py-[10px]'>
                    <div className='flex flex-row space-x-2 px-4 '>
                        <ButtonBase
                            label={t('cancel')!}
                            size='xs'
                            onClick={onHideTemplateEmail}
                            template='ActionBase'
                        />
                        <ButtonBase
                            label={t('choice')!}
                            size='xs'
                            onClick={() => {
                                handleSelectEmailTemplate(emailTemplateState!);
                                    onHideTemplateEmail();
                            }}
                            template='ActionBlue'
                        />
                    </div>
                </div>
            </div>
        </Modal>
    );
});

export default ModalTemplateEmail;
