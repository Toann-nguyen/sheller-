import { Switch } from 'antd';
import { GroupCodeKey, PermissionShortKey, checkPermission, getColorFromId } from 'core-common';
import { IStaffModel } from 'core-model';
import { StaffContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { TextIcon } from 'src/based/components/common/text-icon';
import { ButtonBase, ImageView } from 'web-components';

interface IProps {
    item: IStaffModel;
    context?: any;
}

export const ItemStaff = observer(({ item, context }: IProps) => {
    const [t, i18n, ready] = useTranslation('staff', { keyPrefix: 'list_staff' });
    const { setCreate, setItemUpdate, updateStatus } = useContext(context) as StaffContextType;

    const onEditEmployee = () => {
        setItemUpdate(item)
        setCreate(true);
    }

    const onUpdateStatus = () => {
        if (item.is_active == 1) {
            item.is_active = 0
        } else {
            item.is_active = 1
        }
        updateStatus(item);
    }
    return (
        <div className='w-full border-b border-gray-100 flex flex-row group'>
            <div className='w-2/5 flex flex-row space-x-2 py-3 pl-3'>
                {item?.avatar_image_id ?
                    <ImageView id={item.avatar_image_id} className="w-[56px] h-[56px] flex-none object-cover rounded-full" />
                    :
                    <div style={{ backgroundColor: getColorFromId(Number(item.id)) }}
                        className='w-[56px] h-[56px] text-white flex-none flex flex-row justify-center items-center rounded-full'>
                        <span className='text-[36px]'>{item.fullname?.charAt(0).toLocaleUpperCase()}</span>
                    </div>
                }
                <div className='w-full space-y-1'>
                    <div className='w-full flex flex-row space-x-1 items-center'>
                        <span className='font-medium text-llg'>{item.fullname}</span>
                        <span className='font-normal text-lmd'>({item.username})</span>
                    </div>
                    <div className='w-full flex flex-row space-x-4'>
                        {item.phone_number &&
                            <TextIcon label={item.phone_number!} icon='call-outline' />
                        }
                        {item.email &&
                            <TextIcon label={item.email!} icon='mail-outline' />
                        }
                        {item.position &&
                            <TextIcon label={item.position!} icon='profile-outline' />
                        }
                    </div>
                </div>
            </div>
            <div className='w-1/5 flex flex-row justify-start items-center'>
                {item.roles &&
                    <span className='text-gray-700'>{item.roles[0]?.name}</span>
                }
            </div>
            <div className='w-2/5 flex flex-row justify-between pr-3'>
                <div className='flex flex-col justify-center items-center w-56 space-y-[2px]'>
                    {item.direct_manager &&
                        <>
                            <span className='font-normal text-lxs text-gray-500'>{t('manager')}</span>
                            <span className='font-medium text-lmd text-gray-900'>{item.direct_manager}</span>
                        </>
                    }
                </div>
                <div className='flex flex-row space-x-[94px] items-center'>
                    <div className='invisible group-hover:visible'>
                        <ButtonBase
                            iconLeft='edit-outline'
                            label={t('update')!}
                            size='xs'
                            template='ActionBaseBorder'
                            onClick={onEditEmployee}
                            disabled={!checkPermission(GroupCodeKey.user)?.find(x => x === PermissionShortKey.update)}
                        />
                    </div>
                    <div className='flex flex-row justify-center items-center space-x-[47px]'>
                        <div className='w-10 h-10 flex-none'>
                            <div className='flex w-full h-full items-center justify-center hover:bg-gray-50 rounded-full'>
                                <Switch checked={item.is_active == 1} size='small'
                                    onChange={onUpdateStatus}
                                    className='text-[12px]'
                                    disabled={!checkPermission(GroupCodeKey.user)?.find(x => x === PermissionShortKey.update)}
                                />
                            </div>
                        </div>
                        {/* <ButtonIcon icon='delete-outline' size='small' /> */}
                    </div>
                </div>
            </div>
        </div>
    );
});
