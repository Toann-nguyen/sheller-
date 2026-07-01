import { Modal, Switch } from 'antd';
import classNames from 'classnames';
import { GroupCodeKey, PermissionShortKey, checkPermission } from 'core-common';
import { ManageTaxModel } from 'core-model';
import { CreateTaxContextType, ManageTaxContextType, useCreateTaxContext } from 'core-modules';
import { ProductAPI } from 'core-server';
import { observer } from 'mobx-react';
import moment from 'moment';
import { useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ButtonBase, IconBase, Toast } from 'web-components';
import { ModalSetDefaultTax } from './modals/modal-set-default-tax';

interface IProps {
    item: ManageTaxModel;
    context?: any;
}

export const TaxItem = observer(({ item, context }: IProps) => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'manage_tax' });
    const { setCreate, setItemUpdate, onRefresh, dataSelect, setDataSelect } = useContext(context) as ManageTaxContextType;
    const { onDelete } = useCreateTaxContext() as CreateTaxContextType
    const [closeModal, setCloseModal] = useState(false)

    const onSelectItem = (item: any) => {
        if (dataSelect.find((x) => x === item)) {
            setDataSelect(dataSelect.filter((x) => x !== item));
        } else setDataSelect([...dataSelect, item]);
    };

    const onChangeStatus = async (item: any) => {
        try {
            let param = {
                status: 1
            };
            if (item.status === 1) param.status = 0;
            else param.status = 1;
            let resApi = await ProductAPI.updateTax(item!.id, param)
            if (!resApi.Status) {
                Toast(resApi.Message || '', 'error');
            } else {
                Toast(resApi.Message, 'success');
                setCloseModal(false)
                onRefresh()
            }
        } catch (e) {
        }
    }

    const onTaxUpdate = () => {
        setItemUpdate(item)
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
    const handleDefaultTax = () => {
        setCloseModal(true)
    }

    return (
        <div className={classNames('w-full border-b border-gray-100 flex flex-row p-3 hover:shadow-md group', { 'bg-blue-50': !!dataSelect.find((x) => x === item) })}>
            <div className='flex-[1] flex flex-col space-y-1'>
                <span className='text-lmd font-medium '>{item.name}</span>
                <div className='flex flex-row items-center space-x-1'>
                    <IconBase icon='clock-outline' size={"16px"} />
                    <span>{moment(item.created_at).format('DD/MM/YYYY')}</span>
                </div>
            </div>
            <div className='flex-[1] flex flex-row items-center justify-between'>
                <div className='flex flex-col space-y-1 items-start w-2/4'>
                    {item.is_default === 1 ? <div
                        className='border-blue-400 border px-3 py-1 text-blue-400 rounded-full'
                    >{t('default')!}</div> :
                        <span onClick={handleDefaultTax} className='text-blue-400 cursor-pointer'>{t("set_default_tax")}</span>}
                </div>
                <div className='invisible group-hover:visible mr-4 w-1/4'>
                    <ButtonBase
                        iconLeft='reload1-outline'
                        label={t('update')!}
                        size='xs'
                        template='ActionBlueOutline'
                        onClick={onTaxUpdate}
                        disabled={!checkPermission(GroupCodeKey.tax)?.find(x => x === PermissionShortKey.update)}
                    />
                </div>
                <div className='flex flex-row items-center gap-2 w-1/4'>
                    {/* <CheckBox
                        disabled={!checkPermission(GroupCodeKey.tax)?.find(x => x === PermissionShortKey.update)}
                        onChange={() => onSelectItem(item)} primary checked={!!dataSelect.find((x) => x === item)!} className="w-10 h-10 text-gray-200" /> */}
                    <Switch
                        defaultChecked={Boolean(item.status)}
                        size='small'
                        onChange={() => { onChangeStatus(item) }}
                        disabled={!checkPermission(GroupCodeKey.tax)?.find(x => x === PermissionShortKey.update)}
                    />
                    {/* <ButtonIcon onClick={handleDelete} className='text-gray-400' icon='delete-outline' size='small'
                        disabled={!checkPermission(GroupCodeKey.tax)?.find(x => x === PermissionShortKey.delete)}
                    /> */}
                </div>
            </div>
            <Modal
                closable={false}
                open={closeModal}
                footer={null}
                onCancel={() => {
                    setCloseModal(false);
                }}
                className='ant-default-tax'
            >
                <ModalSetDefaultTax
                    item={item}
                    onRefresh={onRefresh}
                    setCloseModal={(value) => setCloseModal(value)}
                />
            </Modal>
        </div >
    );
});
