import { Modal } from 'antd';
import classNames from 'classnames';
import { GroupCodeKey, PermissionShortKey, checkPermission } from 'core-common';
import { ManageVendorModel } from 'core-model';
import { CreateVendorContextType, ManageUnitContextType, useCreateVendorContext } from 'core-modules';
import { observer } from 'mobx-react';
import moment from 'moment';
import { useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { ButtonBase, ButtonIcon, CheckBox, IconBase, ImageView, Toast } from 'web-components';
const { confirm } = Modal

interface IProps {
    item: ManageVendorModel;
    context?: any;
}

export const VendorItem = observer(({ item, context }: IProps) => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'manage_vendor' });
    const [toggleCheck, setToggleCheck] = useState(false)
    const { setCreate, setItemUpdate, onRefresh } = useContext(context) as ManageUnitContextType;
    const { onDelete, onClear } = useCreateVendorContext() as CreateVendorContextType
    const navigate = useNavigate();

    const handleCheck = () => {
        setToggleCheck(!toggleCheck)
    }
    const onUnitUpdate = () => {
        setItemUpdate(item)
        onClear()
        setCreate(true);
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

    const onDetail = (id: number) => {
        navigate(`/warehouses/manage_vendor/${id}`)
    }

    const onDeleteItem = async (item) => {
        confirm({
            title: t("warning"),
            content: t("you_sure_delete_vendor"),
            async onOk() {
                handleDelete()
            },
            onCancel() {
                console.log('Cancel');
            },
        });
    }


    return (
        <div onClick={() => onDetail(item?.id)} className={classNames('w-full cursor-pointer border-b space-x-2 border-gray-100 flex flex-row p-2 items-center hover:shadow-md group', { 'bg-blue-50': toggleCheck })}>
            <div className='border'>
                <ImageView
                    className='w-[96px] h-[56px] object-contain'
                    id={item?.image_ids?.find((item, i) => i === 0)}
                />
            </div>

            <div className='flex-[2] flex flex-col space-y-1'>
                <span className='text-lmd font-medium '>{item.name}</span>
                <div className='flex flex-row items-center space-x-1'>
                    <IconBase className="text-lxs font-normal text-gray-500" icon='clock-outline' size={"12px"} />
                    <span className='text-lxs font-normal text-gray-500'>{t("date_create")}</span>
                    <span className='text-lxs font-normal text-gray-500'>{moment(item.created_at).format('DD/MM/YYYY')}</span>
                </div>
                <div className='flex flex-row items-center space-x-1'>
                    <IconBase className='text-lxs font-normal text-gray-500' icon='location-outline' size={"12px"} />
                    <span className='text-lxs font-normal text-gray-500'>{item.address || "67 Trương Định"}</span>
                </div>
            </div>

            <div className='flex-[2] flex flex-col space-y-1'>
                <span className='text-lmd font-normal text-gray-900'>{item.contact_name || ""}</span>
                {item.phone_number && <div className='flex flex-row items-center space-x-1'>
                    <IconBase className="text-lxs font-normal text-gray-700" icon='call-outline' size={"12px"} />
                    <span className='text-lxs font-normal text-gray-700'>{item.phone_number || ""}</span>
                </div>}
                {item.email && <div className='flex flex-row items-center space-x-1'>
                    <IconBase className='text-lxs font-normal text-gray-700' icon='mail-outline' size={"12px"} />
                    <span className='text-lxs font-normal text-gray-700'>{item.email}</span>
                </div>}
            </div>

            <div className='w-[200px] overflow-hidden flex flex-col space-y-1'>
                <span className='text-lxs font-normal text-gray-500'>URL</span>
                <a href={item.url} target='_blank' className='text-lmd font-normal underline cursor-pointer text-blue-400'>{(item.url || t("no_url"))}</a>
            </div>

            <div className='flex-[1] invisible flex justify-center group-hover:visible mr-4'>
                <ButtonBase
                    iconLeft='reload1-outline'
                    label={t('update')!}
                    size='xs'
                    template='ActionBlueOutline'
                    onClick={onUnitUpdate}
                    disabled={!checkPermission(GroupCodeKey.vendor)?.find(x => x === PermissionShortKey.update)}
                />
            </div>

            <div className='flex-[1] flex flex-row items-center justify-between'>
                <div
                    onClick={(e) => e.stopPropagation()}
                    className='flex flex-row items-center gap-2'>
                    <CheckBox
                        onChange={handleCheck} primary checked={toggleCheck} className="w-10 h-10 text-gray-200"
                        disabled={!checkPermission(GroupCodeKey.vendor)?.find(x => x === PermissionShortKey.update)}
                    />
                    {/* {item?.is_active === 1 ?
                        <button>
                            <IconBase icon='switchon' size={'20px'} color={Colors.blue[600]} />
                        </button>
                        :
                        <button>
                            <IconBase icon='switchoff' size={'20px'} color={Colors.blue[600]} />
                        </button>
                    } */}
                    <ButtonIcon onClick={onDeleteItem} className='text-gray-400' icon='delete-outline' size='small'
                        disabled={!checkPermission(GroupCodeKey.vendor)?.find(x => x === PermissionShortKey.update)}
                    />
                </div>
            </div>
        </div >
    );
});
