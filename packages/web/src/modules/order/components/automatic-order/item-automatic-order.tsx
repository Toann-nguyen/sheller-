import { Switch } from 'antd';
import classNames from 'classnames';
import { ManageUnitModel } from 'core-model';
import { AutomaticOrderContextType, useCreateAutomaticOrderContext } from 'core-modules';
import { ProductAPI } from 'core-server';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { ButtonBase, CheckBox, IconBase, Toast } from 'web-components';

interface IProps {
    item: ManageUnitModel;
    context?: any;
}

export const ItemAutomaticOrder = observer(({ item, context }: IProps) => {
    const [t, i18n, ready] = useTranslation('automatic-process-order');
    const { setCreate, setItemUpdate, onRefresh, dataSelect, setDataSelect } = useContext(context) as AutomaticOrderContextType;
    const { onDelete } = useCreateAutomaticOrderContext()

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
            Toast(t(res.message), 'success');
            onRefresh();
        } else {
            Toast(res.message, 'error');
        }
    }

    return (
        <div className={classNames('w-full border-b border-gray-100 flex flex-row p-3 hover:shadow-md group', { 'bg-blue-50': !!dataSelect.find((x) => x === item)! })}>
            <CheckBox onChange={() => handleChange(item)} primary
                checked={!!dataSelect.find((x) => x === item)!}
                className=" text-gray-200" />
            <div className='w-2/3 flex flex-col space-y-1'>
                <span className='text-lmd font-medium '>{item.name}</span>
                <div className='flex flex-row items-center space-x-1'>
                    <IconBase icon='change-outline' size={"12px"} />
                    <span>{t("trigger")}: </span>
                    <span>14 gio hang ngay</span>
                </div>
            </div>
            <div className=' w-1/3 flex flex-row items-center justify-between'>
                <div className='invisible group-hover:visible mr-4'>
                    <ButtonBase
                        iconLeft='reload1-outline'
                        label={t('update')!}
                        size='xs'
                        template='ActionBlueOutline'
                        onClick={onUnitUpdate}
                    />
                </div>
                <div className='w-1/2 flex flex-row items-center gap-2'>
                    <Switch
                        defaultChecked={Boolean(item.is_active)}
                        onChange={() => { handleChangeStatus(item) }}
                        size='small' />

                </div>
                <button className='flex justify-end invisible group-hover:visible mr-4' onClick={handleDelete}>
                    <IconBase color={Colors.gray[500]} icon="delete-outline" size={20} />
                </button>
            </div>
        </div >
    );
});
