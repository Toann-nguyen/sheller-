import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ButtonBase, IconBase, InputLabel, RadioGroup } from "web-components";
import './modal-add-new-product.css';
interface IProps {
    onCloseModal: (value: boolean) => void
}
export const ModalAddnewProduct = observer(({ onCloseModal }: IProps) => {
    const { t, } = useTranslation("pos")
    return <div className="w-full">
        <div className="flex justify-between items-center px-3 py-3 border-b">
            <span className="font-medium text-llg">{t("add_new_product")}</span>
            <button className="" onClick={() => { onCloseModal(false) }}>
                <IconBase icon="close-outline" />
            </button>
        </div>
        <div className="px-3 space-y-1 pt-5">
            <InputLabel
                size="large"
                placeholder={t('enter_name_product')}
                label={t("name_product")}
                value=""
                onChange={() => { }}
            />
            <div className="flex text-md">
                <span className="pl-10">{t("type_product")}:</span>
                <RadioGroup
                    data={[
                        { label: t("sp_normal"), value: "sp_normal" },
                        { label: t("sp_sevice"), value: "sp_sevice" },
                    ]}
                />

            </div>
            <InputLabel
                placeholder={t('enter_sku')}
                label={t("sku")}
                value=""
                onChange={() => { }}
            />
            <InputLabel
                placeholder={t('barcode')}
                label={t("enter_barcode")}
                value=""
                onChange={() => { }}
            />
            <InputLabel
                placeholder={t('choose_unit')}
                label={t("unit_caculator")}
                value=""
                onChange={() => { }}
            />
        </div>
        <div className="flex justify-end px-2 py-2 border-t absolute bottom-0 bg-white z-[9999] inset-x-0 ">
            <ButtonBase label={t("cancel")!} size="xs" onClick={() => { onCloseModal(false) }} />
            <ButtonBase label={t("add_new")!} size="xs" iconLeft="add-outline" disabled />
        </div>
    </div>


})