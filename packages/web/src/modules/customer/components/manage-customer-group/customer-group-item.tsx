import { Modal, Switch } from 'antd';
import classNames from 'classnames';
import { ManageCustomerGroupModel } from 'core-model';
import { CreateCustomerGroupContextType, ManageCustomerGroupContextType, useCreateCustomerGroupContext } from 'core-modules';
import { CustomerAPI } from 'core-server';
import { observer } from 'mobx-react';
import moment from 'moment';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { hideLoading, showLoading } from 'web-common';
import { ButtonBase, ButtonIcon, IconBase, Toast } from 'web-components';
const { confirm } = Modal;

interface IProps {
    item: ManageCustomerGroupModel;
    context?: any;
}

export const CustomerGroupItem = observer(({ item, context }: IProps) => {
    const [t, i18n, ready] = useTranslation('customer', { keyPrefix: 'manage_customer_group' });
    const { setCreate, setItemUpdate, onRefresh, dataSelect, setDataSelect } = useContext(context) as ManageCustomerGroupContextType;
    const { onDelete } = useCreateCustomerGroupContext() as CreateCustomerGroupContextType

    const onCustomerGroupUpdate = () => {
        setItemUpdate(item)
        setCreate(true);
    }

    const handleChange = (item) => {
        if (dataSelect.find((x) => x === item)) {
            setDataSelect(dataSelect.filter((x) => x !== item));
        } else setDataSelect([...dataSelect, item]);
    }

    const handleChangeStatus = async (item) => {
        let param = {
            is_active: 1
        }
        if (item.is_active === 1) {
            param.is_active = 0
        }
        showLoading()
        const res = await CustomerAPI.updateCustomerGroup(item.id, param)
        if (res.Status) {
            Toast(t("success_update_customer_group"), 'success');
            onRefresh();
        } else {
            Toast(res.Message, 'error');
        }
        hideLoading()
    }

    const handleDelete = async () => {
        showLoading()
        let res = await onDelete(item)
        if (res.status) {
            Toast(t(res.message), 'success');
            onRefresh();
        } else {
            Toast(res.message, 'error');
        }
        hideLoading()
    }

    const modalAskeBeforeDelete = () => {
        confirm({
            title: t('delete_customer_group'),
            content: t('delete_customer_group_confirm'),
            onOk() {
                handleDelete()
            },
            onCancel() {
                console.log('Cancel');
            },
        });
    }

    return (
        <div className={classNames('w-full border-b border-gray-100 flex flex-row p-3 hover:shadow-md group', { 'bg-blue-50': !!dataSelect.find((x) => x === item)! })}>
            <div className='flex-[1] flex flex-col space-y-1'>
                <span className='text-lmd font-medium '>{item.name}</span>
                <div className='flex flex-row items-center space-x-1'>
                    <IconBase icon='clock-outline' size={"16px"} />
                    <span>{moment(item.created_at).format('DD/MM/YYYY')}</span>
                </div>
            </div>
            <div className='flex-[1] flex flex-row items-center justify-end'>
                <div className='invisible group-hover:visible mr-4'>
                    <ButtonBase
                        iconLeft='reload1-outline'
                        label={t('update')!}
                        size='xs'
                        template='ActionBlueOutline'
                        onClick={onCustomerGroupUpdate}
                    />
                </div>
                <div className='flex flex-row items-center gap-2'>
                    {/* <CheckBox onChange={() => handleChange(item)} primary
                        checked={!!dataSelect.find((x) => x === item)!}
                        className="w-10 h-10 text-gray-200" /> */}
                    <Switch
                        defaultChecked={Boolean(item.is_active)}
                        onChange={() => { handleChangeStatus(item) }}
                        size='small' />
                    <ButtonIcon onClick={modalAskeBeforeDelete} className='text-gray-400' icon='delete-outline' size='small' />
                </div>
            </div>
        </div >
    );
});
