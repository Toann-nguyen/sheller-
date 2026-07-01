import { Switch } from 'antd';
import classNames from 'classnames';
import { NOTIFICATION_TEMPLATE_STATUS, NotificationTemplateModel } from 'core-model';
import { NotificationTemplateContextType, useCreateNotificationTemplateContext } from 'core-modules';
import { AddvanceSettingAPI } from 'core-server';
import parse from 'html-react-parser';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { hideLoading, showLoading } from 'web-common';
import { ButtonBase, ButtonIcon, Toast } from 'web-components';

interface IProps {
    item: NotificationTemplateModel;
    context?: any;
}

export const ItemNotifyTemplate = observer(({ item, context }: IProps) => {
    const { onDelete } = useCreateNotificationTemplateContext()
    const { setCreate, onRefresh, itemUpdate, setItemUpdate } = useContext(context) as NotificationTemplateContextType;
    const [t, i18n, ready] = useTranslation('general-setting', { keyPrefix: "notification_template" });

    const onUnitUpdate = () => {
        setItemUpdate(item)
        setCreate(true);
    }

    const handleChangeStatus = async (item) => {
        try {
            let param = {
                status: NOTIFICATION_TEMPLATE_STATUS.ACTIVE
            }
            if (item.status === 1) {
                param.status = 0
            }
            showLoading()
            const res = await AddvanceSettingAPI.updateNotificationTemplate(item.id, param)
            if (res.Status) {
                Toast(res.Message, 'success');
                onRefresh();
            } else {
                Toast(res.Message, 'error');
            }
            hideLoading()
        } catch (error) {
            console.warn(error)
        }
    }

    const handleDelete = async () => {
        try {
            showLoading()
            let res = await onDelete(item)
            if (res.status) {
                Toast(res.message, 'success');
                onRefresh();
            } else {
                Toast(res.message, 'error');
            }
            hideLoading()
        } catch (error) {
            console.warn(error)
        }
    }

    return (
        <div className={classNames('w-full border-b border-gray-100 flex flex-row p-3 hover:shadow-md group')}>
            <div className='flex-[1] flex flex-col space-y-1'>
                <span className='text-lmd font-medium'>{item.name}</span>
                <span className='text-lmd text-gray-500'>{parse(item.template_text!)}</span>
            </div>
            <div className='flex-[1] flex flex-row items-center justify-end'>
                <div className='invisible group-hover:visible mr-4'>
                    <ButtonBase
                        iconLeft='reload1-outline'
                        label={t('update')!}
                        size='xs'
                        template='ActionBlueOutline'
                        onClick={onUnitUpdate}
                    />
                </div>
                <Switch
                    className={classNames({ 'bg-blue-600': Boolean(item.status) == true },
                        { 'bg-gray-300': Boolean(item.status) == false })
                    }
                    defaultChecked={Boolean(item.status)}
                    onChange={() => { handleChangeStatus(item) }}
                    size='small'
                />
                <ButtonIcon onClick={handleDelete} className='text-gray-400' icon='delete-outline' size='small'
                />
            </div>
        </div >
    );
});
