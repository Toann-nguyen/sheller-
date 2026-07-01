import { Switch } from 'antd';
import classNames from 'classnames';
import { GroupCodeKey, PermissionShortKey, checkPermission } from 'core-common';
import { ManageUnitModel } from 'core-model';
import { CreateUnitContextType, ManageUnitContextType, useCreateUnitContext } from 'core-modules';
import { ProductAPI } from 'core-server';
import { observer } from 'mobx-react';
import moment from 'moment';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { ButtonBase, ButtonIcon, CheckBox, IconBase, Toast } from 'web-components';

interface IProps {
    item: ManageUnitModel;
    context?: any;
}

export const UnitItem = observer(({ item, context }: IProps) => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'manage_units' });
    const { setCreate, setItemUpdate, onRefresh, dataSelect, setDataSelect } = useContext(context) as ManageUnitContextType;
    const { onDelete } = useCreateUnitContext() as CreateUnitContextType

    const onUnitUpdate = () => {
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
        const res = await ProductAPI.updateCountingUnit(item.id, param)
        if (res.Status) {
            Toast(t("success_update_unit"), 'success');
            onRefresh();
        } else {
            Toast(res.Message, 'error');
        }
    }

    const handleDelete = async () => {
        let res = await onDelete(item)
        if (res.status) {
            Toast(res.message, 'success');
            onRefresh();
        } else {
            Toast(res.message, 'error');
        }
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
                        onClick={onUnitUpdate}
                        disabled={!checkPermission(GroupCodeKey.countingunit)?.find(x => x === PermissionShortKey.update)}
                    />
                </div>
                <div className='flex flex-row items-center gap-2'>
                    <CheckBox onChange={() => handleChange(item)} primary
                        checked={!!dataSelect.find((x) => x === item)!}
                        className="w-10 h-10 text-gray-200"
                        disabled={!checkPermission(GroupCodeKey.countingunit)?.find(x => x === PermissionShortKey.update)}
                    />
                    <Switch
                        defaultChecked={Boolean(item.is_active)}
                        onChange={() => { handleChangeStatus(item) }}
                        size='small'
                        disabled={!checkPermission(GroupCodeKey.countingunit)?.find(x => x === PermissionShortKey.update)}
                    />
                    <ButtonIcon onClick={handleDelete} className='text-gray-400' icon='delete-outline' size='small'
                        disabled={!checkPermission(GroupCodeKey.countingunit)?.find(x => x === PermissionShortKey.delete)}
                    />
                </div>
            </div>
        </div >
    );
});
