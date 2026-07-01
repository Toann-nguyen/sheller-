import { Dropdown, Space, Switch } from 'antd';
import { CONTRACT_TEMPLATE_TYPE, ContractTemplateModel } from 'core-model';
import { useManagementContractTemplateContext } from 'core-modules';
import { AddvanceSettingAPI } from 'core-server';
import { observer } from 'mobx-react';
import moment from 'moment';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ModalPreviewContract } from 'src/modules/sale/containers/contracts/create/modal-preview-contract/modal-preview-contract';
import { dataVariable } from 'web-common';
import { ButtonBase, ButtonIcon, Toast } from 'web-components';
interface IProps {
    index: number;
    item: ContractTemplateModel;
    context?: any;
}
export const ItemContract = observer(({ item, context, index }: IProps) => {
    const [t, i18n, ready] = useTranslation('contract-template');
    const [opentPreview, setOpentPreview] = useState(false)
    const { setItemUpdate, setCreateOrUpdate, onRefresh } = useManagementContractTemplateContext()
    const onUpdate = () => {
        setItemUpdate({ ...item, type: Number(item.type) })
        setCreateOrUpdate(true)
    }

    const handleChangeStatus = async (item) => {
        let param = {
            is_active: 1
        }
        if (item.is_active === 1) {
            param.is_active = 0
        }
        const res = await AddvanceSettingAPI.updateTemplateContract(item.id, param)
        if (res.Status) {
            Toast(res.Message, 'success');
            onRefresh();
        } else {
            Toast(res.Message, 'error');
        }
    }
    const deleteTemplateContract = async (item) => {
        const res = await AddvanceSettingAPI.deleteTemplateContract(item.id)
        if (res.Status) {
            Toast(res.Message, 'success');
            onRefresh();
        } else {
            Toast(res.Message, 'error');
        }
    }

    const getNameCharecter = (text) => {
        var str = text;
        var acronym = str.slice(0, 2).toUpperCase();
        return acronym
    }

    const dataType = [
        {
            value: CONTRACT_TEMPLATE_TYPE.BUY,
            label: t("buy")
        },
        {
            value: CONTRACT_TEMPLATE_TYPE.SELL,
            label: t("sell")
        },
        {
            value: CONTRACT_TEMPLATE_TYPE.RULE,
            label: t('rule'),
        },
        {
            value: CONTRACT_TEMPLATE_TYPE.ADDENDUM,
            label: t('addendum_contract'),
        },
        {
            value: CONTRACT_TEMPLATE_TYPE.OTHER,
            label: t("other")
        },
    ]

    return (
        <div className='h-[48px] flex flex-row group pl-3 pr-2 hover:bg-blue-50 w-full  items-center'>
            <div className='flex flex-1 flex-row space-x-2'>
                <span className='font-medium v-llg'>#{index + 1} {item.name}</span>
            </div>
            <div className='flex flex-1 flex-row'>
                <Dropdown
                    trigger={['hover']}
                    dropdownRender={() =>
                        <div className='flex flex-col bg-white shadow-lg p-2'>
                            <span>{t("created_at")}: {item.created_by_name}</span>
                            <span>{t("created_by")}: {moment(item.created_at).format('DD/MM/YYYY')}</span>
                        </div>
                    }
                >
                    <Space>
                        <span>{moment(item.created_at).format('DD/MM/YYYY')}</span>
                        <div className='bg-blue-600 rounded-full p-1.5 flex items-center justify-center'>
                            <span className='text-white leading-none'>{getNameCharecter(item.created_by_name)}</span>
                        </div>
                    </Space>
                </Dropdown>
            </div>
            <div className='flex-1'>
                <div className=' text-lmd text-white bg-blue-600 inline-block px-2 py-1 skew-x-[345deg] font-medium'>{dataType.find(el => el.value == item.type)?.label || t("other")}</div>
            </div>
            <div className='flex-[0.5]'>
                <ButtonBase
                    template='ActionBlueOutline'
                    label={t("update") || ""}
                    className='mr-[20px] invisible group-hover:visible'
                    onClick={onUpdate}
                    size='small'
                />
            </div>
            <div className='flex flex-1 flex-row items-center justify-center'>
                <div className='w-10 h-10 flex-none mr-3 '>
                    <div className='flex w-full h-full items-center justify-center hover:bg-gray-50 rounded-full'>
                        <Switch
                            defaultChecked={Boolean(item.is_active)}
                            style={{ backgroundColor: Boolean(item.is_active) == true ? "#174291" : "gray" }}
                            size='small'
                            onChange={() => { handleChangeStatus(item) }}
                            className='text-[12px]' />
                    </div>
                </div>
                <ButtonIcon
                    onClick={() => deleteTemplateContract(item)}
                    icon='delete-outline'
                    size='medium' />
                <ButtonIcon
                    onClick={() => setOpentPreview(true)}
                    icon='eye-outline'
                    size='medium' />
                <ModalPreviewContract
                    onCloseModal={(value) => setOpentPreview(value)}
                    htmlContent={item.template_text || ""}
                    openModal={opentPreview}
                    dataMaping={dataVariable as any}
                    viewCase="template_view" />
            </div>
        </div>
    );
});
