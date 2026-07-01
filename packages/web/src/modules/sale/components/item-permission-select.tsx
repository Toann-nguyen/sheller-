import { Dropdown } from "antd";
import classNames from "classnames";
import { PermissionShareWarehouseModel } from "core-model";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";
interface IProps {
    item: PermissionShareWarehouseModel;
    onRemove: () => void;
}
export const ItemPermissionSelect = ({ item, onRemove }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'modal_create_warehouse' });
    const [openRole, setOpenRole] = useState<boolean>(false);
    const data2 = [
        {
            key: 'view_only',
            label: t('view_only')
        },
        {
            key: 'view_edit',
            label: t('view_edit')
        },
        {
            key: 'manage',
            label: t('manage')
        }
    ];

    const renderRole = (activeId) => {
        return <div className='w-[200px] shadow-lg bg-white'>
            {data2.map((obj, index) =>
                <button key={obj.key}
                    onClick={() => {
                        item.user_role = obj.key as any;
                        setOpenRole(false);
                    }}
                    className={classNames("px-3 py-1 hover:bg-gray-100 w-full flex", { "bg-blue-100": activeId === obj.key })}>
                    {obj?.label}
                </button>
            )}
        </div>
    }
    return <div className="flex flex-row items-center justify-between px-3">
        <div className='w-2/4 border-b flex flex-row justify-between'>
            <span>
                {item.user?.fullname}
            </span>
            <button onClick={() => onRemove()}>
                <IconBase icon='close-outline' size={"16px"} />
            </button>
        </div>
        <div className='w-1/4'>
            <Dropdown
                overlayStyle={{ zIndex: 99999 }}
                placement='bottomRight'
                trigger={['click']}
                dropdownRender={()=>renderRole(item.user_role)}
                open={openRole}
                onOpenChange={(value) => setOpenRole(value)}
            >
                <button
                    onClick={() => { setOpenRole(true) }} className='space-x-1 w-full border-b justify-between flex py-2'>
                    <span className='text-lmd font-medium'>{t(item.user_role!)}</span>
                    <IconBase icon='arrowdown' size={'16px'} />
                </button>
            </Dropdown>
        </div>
    </div>
}