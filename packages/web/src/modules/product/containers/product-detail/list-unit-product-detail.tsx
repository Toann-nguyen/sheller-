import { useProductDetailContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, CollapseExtend, Toast } from "web-components";
import { BarUpdateProductDetail } from "../../components/bar-update";
import { SettingUnitsProductDetail } from "../../components/product-detail/setting-units-product-detail";

export const ListUnitProductDetail = observer(() => {
    const { t } = useTranslation('product', { keyPrefix: 'detail' });

    const { onUpdateProduct, onValidateProductItem, getDataDetail, isOpenButtonUpdate, setOpenButtonUpdate, setStateEditProductDetail, stateEditProductDetail, onCloseStateEdit } = useProductDetailContext()
    const onSubmited = async () => {
        showLoading()
        const validate = await onValidateProductItem()
        if (validate) {
            const res = await onUpdateProduct()
            if (res.status) {
                Toast(res.message, 'success')
            } else {
                Toast(res.message, 'error')
            }
            await getDataDetail()
            onCloseStateEdit()
        } else {
            Toast(t('please_fill_in_the_required_fields'), 'error')
        }
        hideLoading()

    }

    return (
        <div className="mx-3 border border-gray-100 rounded-[1px]">
            <div className="flex items-center justify-between">
                <div className="text-llg font-medium p-3">{t('unit')}</div>
                {(stateEditProductDetail.value === 'default') &&
                    <ButtonBase
                        label={t('edit')!}
                        className="text-blue-400 text-lmd"
                        size="small"
                        template="ActionBgNone"
                        onClick={() => setStateEditProductDetail({ key: 'unit', value: 'edit' })}
                    />}
            </div>
            <SettingUnitsProductDetail />
            <CollapseExtend isOpen={!!(stateEditProductDetail.key === 'unit' && stateEditProductDetail.value === 'edit')}>
                <BarUpdateProductDetail
                    onSubmited={onSubmited}
                    closeButton={() => onCloseStateEdit()}
                />
            </CollapseExtend>
        </div>
    )
})
