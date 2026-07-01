import { Dropdown } from 'antd';
import {
    EmailContactProvider,
    EmailTemplateModel,
    useContactDetailContext,
    useProviderEmailContactContext
} from 'core-modules';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ButtonBase, IconBase, InputCKediter, InputEditing, Toast } from 'web-components';

import { hideLoading, showLoading } from 'web-common';
import { PurposeCallContact } from '../../components/detail-contact/purpose-call-contact';
import ModalTemplateEmail from '../modal-template-email/modal-template-email';

export const EmailContactContainer = () => {
    return (
        <EmailContactProvider>
            <EmailContact />
        </EmailContactProvider>
    );
};

const EmailContact = () => {
    const [isShowTemplateEmail, setIsShowTemplateEmail] = useState<boolean>(false);
    const [template, setTemplate] = useState<EmailTemplateModel>();
    const { purpose, setPurpose, emailTemplate, setEmailTemplate, emailSelect, setEmailSelect, onCareEmail, onCancel } =
        useProviderEmailContactContext();
    const { detail, setLoadingHistory } = useContactDetailContext();
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'email_contact' });

    useEffect(() => {
        setEmailTemplate(template!);
    }, [template]);
    let itemsTemp: any = [];
    if (detail?.email) {
        itemsTemp.push({
            label: <span className=' font-normal text-md'>{detail?.email}</span>,
            key: '0',
            onClick: () => setEmailSelect(detail?.email!)
        },)
    }
    if (detail?.email2) {
        itemsTemp.push({
            label: <span className=' font-normal text-md'>{detail?.email2}</span>,
            key: '1',
            onClick: () => setEmailSelect(detail?.email2!)
        },)
    }
    if (detail?.email3) {
        itemsTemp.push({
            label: <span className=' font-normal text-md'>{detail?.email3}</span>,
            key: '3',
            onClick: () => setEmailSelect(detail?.email3!)
        },)
    }
    const dataPurposeEmail = [
        {
            id: 1,
            icon: 'tag-outline',
            size: '12',
            name: t('care_email')
        },
        {
            id: 2,
            icon: 'tag-outline',
            size: '12',
            name: t('contact_email')
        },
        {
            id: 3,
            icon: 'tag-outline',
            size: '12',
            name: t('notify_email')
        },
        {
            id: 4,
            icon: 'tag-outline',
            size: '12',
            name: t('care_email_1')
        },
        {
            id: 5,
            icon: 'tag-outline',
            size: '12',
            name: t('care_email_2')
        }
    ];

    const onHideTemplateEmail = () => {
        setIsShowTemplateEmail(false);
    };

    const onSetTemplate = (template: EmailTemplateModel) => {
        setTemplate(template);
    };

    const onSubmit = async () => {
        try {
            setLoadingHistory(true);
            showLoading();
            let res = await onCareEmail(detail?.id!, t('error_purpose'), t('success_mail'));
            setLoadingHistory(false);
            hideLoading();
            if (!res.status) {
                Toast(res.message!, 'error');
            } else {
                Toast(res.message!, 'success');
            }
            setTemplate(undefined);
        } catch (e) {
            setLoadingHistory(false);
            hideLoading()
        }
    };

    const onCancelEmail = () => {
        onCancel();
        setTemplate(undefined);
    };

    if (!emailSelect) {
        setEmailSelect(detail?.email!);
    }
    return (
        <>
            <ModalTemplateEmail
                isShowTemplateEmail={isShowTemplateEmail}
                onHideTemplateEmail={onHideTemplateEmail}
                onSetTemplate={onSetTemplate}
            />
            <div className='w-full bg-gray-25'>
                <div className='w-full pt-3 px-3 py-1 space-y-1'>
                    <div className='w-full flex flex-row space-x-2 items-center'>
                        <span className=' w-[109px] flex-none flex justify-end font-normal text-md'>
                            {t('send_to')}:
                        </span>
                        <div className=' w-8/12'>
                            {itemsTemp.length > 0 &&
                                <>
                                    {itemsTemp.length === 1 ?
                                        <span className=' font-normal text-md'>{detail?.email}</span>
                                        :
                                        <Dropdown menu={{ items: itemsTemp }} trigger={['click']}>
                                            <button className='flex w-full flex-row justify-between items-center pr-1 pb-[2px] border border-transparent focus:border-blue-600 focus:border'>
                                                <span className=' font-normal text-md'>{emailSelect}</span>
                                                <IconBase icon='arrowdown' size={16} />
                                            </button>
                                        </Dropdown>
                                    }
                                </>
                            }
                        </div>
                    </div>
                    <div className='w-full flex flex-row space-x-2 items-center'>
                        <span className=' w-[109px] flex-none flex justify-end font-normal text-md'>{t('title')}:</span>
                        <div className='w-8/12'>
                            <InputEditing
                                onBlur={() => { }}
                                autoFocus
                                placeholder={t('enter_title')!}
                                onChange={(subject) => {
                                    setTemplate({ ...template, template_subject: subject });
                                }}
                                value={template?.template_subject}
                            />
                        </div>
                    </div>
                    <div className='w-full flex flex-row space-x-2 items-center'>
                        <span className=' w-[109px] flex-none flex justify-end font-normal text-md'>
                            {t('sampling')}:
                        </span>
                        {template?.name ? (
                            <div className='flex flex-row space-x-2 items-center group'>
                                <span className='font-normal text-md'>{template?.name}</span>
                                <button
                                    className=' group-hover:visible invisible'
                                    onClick={() => setIsShowTemplateEmail(true)}
                                >
                                    <IconBase icon='edit-outline' size={16} />
                                </button>
                            </div>
                        ) : (
                            <span className='font-normal text-md'>
                                {t('choose_an_email_template')}{' '}
                                <button
                                    onClick={() => setIsShowTemplateEmail(true)}
                                    className='underline text-blue-400'
                                >
                                    {t('here')}
                                </button>
                            </span>
                        )}
                    </div>
                </div>
                <div className='w-full px-3'>
                    <div className='w-full space-y-1'>
                        <span className=' font-medium text-lmd'>{t('content')}</span>
                        <div className='w-full h-[300px]'>
                            <InputCKediter
                                placeholder=''
                                className='w-full'
                                onChange={(content) =>
                                    template?.template_subject == ''
                                        ? null
                                        : setTemplate({ ...template, template_text: content })
                                }
                                value={template?.template_text || ''}
                            />
                        </div>
                    </div>
                </div>
                <div className='w-full pt-3 mb-3'>
                    <PurposeCallContact
                        suggest={t('suggest')!}
                        title={t('purpose')!}
                        placeholder={t('enter_the_purpose_of_mail')!}
                        dataPurpose={dataPurposeEmail}
                        value={purpose || ''}
                        setValue={setPurpose}
                    />
                </div>
                <div className='border-t border-gray-200 px-3 py-[10px] flex flex-row justify-end space-x-2'>
                    <ButtonBase label={t('cancel')!} onClick={onCancelEmail} template='ActionBase' />
                    <ButtonBase iconLeft='send-outline' label={t('send')!} onClick={onSubmit} template='ActionBlue' />
                </div>
            </div>
        </>
    );
};
