import { Switch } from 'antd';
import { GroupCodeKey, PermissionShortKey, checkPermission } from 'core-common';
import { WarehousePackageTemplateModel } from 'core-model';
import { PackagingTemplateManagementContextType } from 'core-modules';
import { useContext, useReducer } from 'react';
import { useTranslation } from 'react-i18next';
import { ButtonBase, ButtonIcon } from 'web-components';

interface IProps {
    item: WarehousePackageTemplateModel;
    context: any;
}

export const ItemPackagingManagement = ({ item, context }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'packaging_management' });
    const { setItemUpdate, setCreate, onUpdateActive, onRefresh } = useContext(context) as PackagingTemplateManagementContextType;
    let [, forceUpdate] = useReducer(x => x + 1, 0);
    const onUpdate = () => {
        setItemUpdate(item)
        setCreate(true);
    }

    const updateActive = async () => {
        let value = item?.active === 1 ? 0 : 1;
        let res = await onUpdateActive(item.id, { ...item, is_active: value });
        if (res.status) {
            item!.active = value;
            forceUpdate()
        }
    }

    return (
        <div className='w-full flex flex-row py-[9px] pl-3 pr-2 group hover:bg-gray-50'>
            <div className='w-1/2 flex flex-row space-x-2'>
                <div className='w-full flex  space-y-1 '>
                    <div className='space-y-1 flex flex-col w-1/2'>
                        <span className='font-medium text-llg text-black'>{item.name}</span>
                        <span className='font-normal text-lmd'>{t("type_packing")}: {item.specification?.name}</span>
                        <span className='font-normal text-lmd'>{t("material")}: {item.material?.name}</span>
                    </div>
                    <div className='space-y-1 flex flex-col w-1/2'>
                        <span className='font-normal text-lmd'>{t("long_template")} {item.long} mm</span>
                        <span className='font-normal text-lmd'>{t("width_template")} {item.width} mm</span>
                        <span className='font-normal text-lmd'>{t("height_template")} {item.height} mm</span>
                    </div>
                </div>
            </div>
            <div className='w-1/2 flex flex-row justify-between items-center'>
                <div className='flex flex-col w-1/3'>
                    <span className='font-medium text-lmd text-gray-900'>{t("note")}</span>
                    <span className='truncate'>{item.notes} </span>
                </div>
                <div className='text-center flex flex-col w-1/3 '>
                    <span className='font-medium text-lmd text-gray-900'>{t("creator")}</span>
                    <span>{item.created_by?.fullname}</span>
                </div>
                <div className='flex flex-row items-center justify-center'>
                    {checkPermission(GroupCodeKey.package_template)?.find(x => x === PermissionShortKey.update) &&
                        <ButtonBase
                            template='ActionBlueOutline'
                            label='Cập nhật'
                            className='mr-[22px] invisible group-hover:visible'
                            size='small'
                            onClick={onUpdate}
                        />
                    }
                    <div className='w-10 h-10 flex-none mr-3 '>
                        <div className='flex w-full h-full items-center justify-center hover:bg-gray-50 rounded-full'>
                            <Switch size='small' onClick={updateActive} className='text-[12px]' defaultChecked={item.active == 1 ? true : false} />
                        </div>
                    </div>
                    <ButtonIcon icon='delete-outline' size='small' color='#E2E2E2' />
                </div>
            </div>
        </div>
    );
};
