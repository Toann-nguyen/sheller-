import { AutomaticOrderContext, AutomaticOrderContextType, useCreateAutomaticOrderContext } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { BaseSelectChipV3, CheckBox, IconBase, ItemChip3 } from "web-components";
import { ExportVAT, TypeAccount, dataDeposit, dataForm, dataPeriod, dataReposit } from "../data-info";
interface IProps {
    removeCondition: (id: number) => void
}
export const Payments = observer(({ removeCondition }: IProps) => {
    const [t, i18n, ready] = useTranslation('automatic-process-order')
    const { data, onSubmit, onUpdate, onClear, initDataUpdate } = useCreateAutomaticOrderContext()
    const { onRefresh, filter } = useContext(AutomaticOrderContext) as AutomaticOrderContextType;
    const onChange = (item, data) => {
        if (data == item) {
            data = item.id
        } else {
            data = item.id
        }
        onRefresh()
    }
    const onChangeForm = (item) => {
        if (data.payments.form == item) {
            data.payments.form = item.id
        } else {
            data.payments.form = item.id
        }
        onRefresh()
    }

    return <div className="w-full ">
        <div className="flex space-x-1">
            <span className="font-medium">{t("payment")}   </span>
            <button onClick={(() => removeCondition(2))}> <IconBase color={Colors.gray[400]} icon="delete-outline" size={"16px"} /></button>
        </div>
        <div className="flex flex-col space-y-2 pt-2">
            <div className="flex space-x-1">
                <CheckBox size="xs" />
                <BaseSelectChipV3
                    title={t("form")}
                    data={dataForm}
                    renderItem={(item, index) =>
                        <ItemChip3 key={index}
                            showIcon={false}
                            checked={!!data.payments.form == item.id}
                            label={t(item.title)}
                            onChange={() => {
                                onChangeForm(item);
                            }}
                        />
                    }
                />
            </div>
            <div className="flex space-x-1">
                <CheckBox size="xs" />
                <BaseSelectChipV3
                    title={t("payment_period")}
                    data={dataPeriod}
                    renderItem={(item, index) =>
                        <ItemChip3 key={index}
                            showIcon={false}
                            checked={!!data.payments.payment_period == item.id}
                            label={t(item.title)}
                            onChange={() => {
                                onChange(item, data.payments.payment_period);
                            }}
                        />
                    }
                />
            </div>
            <div className="flex space-x-1">
                <CheckBox size="xs" />
                <BaseSelectChipV3
                    title={t("payment_deposit")}
                    data={dataDeposit}
                    renderItem={(item, index) =>
                        <ItemChip3 key={index}
                            showIcon={false}
                            checked={!!data.payments.payment_deposit == item.id}
                            label={t(item.title)}
                            onChange={() => {
                                onChange(item, data.payments.payment_deposit);
                            }}
                        />
                    }
                />
            </div>
            <div className="flex space-x-1">
                <CheckBox size="xs" />
                <BaseSelectChipV3
                    title={t("refund_reposit")}
                    data={dataReposit}
                    renderItem={(item, index) =>
                        <ItemChip3 key={index}
                            showIcon={false}
                            checked={!!data.payments.payment_reposit == item.id}
                            label={t(item.title)}
                            onChange={() => {
                                onChange(item, data.payments.payment_reposit);
                            }}
                        />
                    }
                />
            </div>
            <div className="flex space-x-1">
                <CheckBox size="xs" />
                <BaseSelectChipV3
                    title={t("type_account")}
                    data={TypeAccount}
                    renderItem={(item, index) =>
                        <ItemChip3 key={index}
                            showIcon={false}
                            checked={!!data.payments.type_account == item.id}
                            label={t(item.title)}
                            onChange={() => {
                                onChange(item, data.payments.type_account);
                            }}
                        />
                    }
                />
            </div>
            <div className="flex space-x-1">
                <CheckBox size="xs" />
                <BaseSelectChipV3
                    title={t("export_vat")}
                    data={ExportVAT}
                    renderItem={(item, index) =>
                        <ItemChip3 key={index}
                            showIcon={false}
                            checked={!!data.payments.export_VAT == item.id}
                            label={t(item.title)}
                            onChange={() => {
                                onChange(item, data.payments.export_VAT);
                            }}
                        />
                    }
                />
            </div>
        </div>
    </div>

})