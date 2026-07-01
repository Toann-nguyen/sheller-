import { Switch } from 'antd';
import { GroupCodeKey, PermissionShortKey, checkPermission } from 'core-common';
import { ManageRoleContextType } from 'core-modules';
import moment from 'moment';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { ButtonBase, IconBase } from 'web-components';

interface IProps {
    item: any;
    context?: any;
}
export const ItemRole = ({ item, context }: IProps) => {
    const [t, i18n, ready] = useTranslation('manage-role');
    const { setCreate, setDataUpdate, onUpdate, onRefresh, onDeleteOnlyItem } = useContext(context) as ManageRoleContextType;
    const getDate = (value: string) => {
        return value.slice(12, 16) + ' ' + value.slice(8, 10) + '/' + value.slice(5, 7) + '/' + value.slice(0, 4);
    };
    const _onUpdate = async () => {
        if (!onUpdate) return
        let param: any = {
            name: item.name,
            is_active: item.is_active == 0 ? 1 : 0,
            group: item.group,
            menus: item.setting,
            permissions: item.systemSelected
        };
        let res = await onUpdate(param, item.id)
        if (res) onRefresh()
    };

    const _onDelete = async () => {
        let res = await onDeleteOnlyItem(item.id)
        if (res.Status) onRefresh()
    }

    return (
        <div className='flex-none h-[56px] w-full group2'>
            <div className='flex flex-row items-center justify-center w-full h-full '>
                <div className='flex flex-col pl-3 space-y-[2px]' style={{ width: '55%' }}>
                    <span className='text-lmd font-medium text-black'>{item.name}</span>
                    <div className='flex flex-row items-center space-x-4'>
                        <div className='flex flex-row items-center space-x-1'>
                            <IconBase icon='clock-outline' size={12} color={Colors.gray[700]} />
                            <span className='text-lxs text-gray-700'>
                                {t('create_at')}: {getDate(item.created_at)}
                            </span>
                        </div>
                        <div className='flex flex-row items-center space-x-1'>
                            <IconBase icon='clock-outline' size={12} color={Colors.gray[700]} />
                            <span className='text-lxs text-gray-700'>
                                {t('update_at')}: {item.lastest_update_at ? moment(item.lastest_update_at).format('HH:mm DD/MM/YYYY') : undefined}
                            </span>
                        </div>
                    </div>
                </div>
                <div className='invisible group2-hover:visible' style={{ width: '30%' }}>
                    <ButtonBase
                        size='xs'
                        iconLeft='describe-outline'
                        label={t('button_edit') || ''}
                        onClick={() => {
                            setCreate(true), setDataUpdate && setDataUpdate(item);
                        }}
                        disabled={!checkPermission(GroupCodeKey.role)?.find(x => x === PermissionShortKey.update)}
                    />
                </div>
                <div className='flex flex-row items-center justify-around' style={{ width: '15%' }}>
                    <div className='w-10 h-10 flex-none '>
                        <div className='flex w-full h-full items-center justify-center hover:bg-gray-50 rounded-full'>
                            <Switch
                                checked={item.is_active == 1 ? true : false}
                                size='small'
                                onChange={_onUpdate}
                                className='text-[12px]'
                                disabled={!checkPermission(GroupCodeKey.role)?.find(x => x === PermissionShortKey.update)}
                            />
                        </div>
                    </div>
                    {/* <button className='text-gray-200 hover:text-red-400' onClick={_onDelete}>
                        <IconBase icon='delete-outline' size={20} color='currentColor' />
                    </button> */}
                </div>
            </div>
        </div>
    );
};
