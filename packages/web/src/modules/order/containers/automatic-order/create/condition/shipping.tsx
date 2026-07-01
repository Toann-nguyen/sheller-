import { AutomaticOrderContext, AutomaticOrderContextType, useCreateAutomaticOrderContext } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { BaseSelectChipV3, CheckBox, IconBase, ItemChip3 } from "web-components";
import { Method, Point, ShipingFee } from "../data-info";
interface IProps {
    removeCondition: (id: number) => void
}
export const Shipping = observer(({ removeCondition }: IProps) => {
    const [t, i18n, ready] = useTranslation('automatic-process-order')
    const { onRefresh, filter } = useContext(AutomaticOrderContext) as AutomaticOrderContextType;
    const { data, onSubmit, onUpdate, onClear, initDataUpdate } = useCreateAutomaticOrderContext()
    const onChangePaymentPeriod = (item) => {
        // if (data.payments.form.find(x => x === item.id)) {
        //     data.payments.form = data.payments.form.filter(x => x != item.id)
        // }
        // else {
        //     data.payments.form = [...data.payments.form, item.id]
        // }
        onRefresh()

    }

    return <div className=" w-full pt-2">
        <div className="flex space-x-1">
            <span className="font-medium">{t("shipping")} </span>
            <button onClick={(() => removeCondition(3))}> <IconBase color={Colors.gray[400]} icon="delete-outline" size={"16px"} /></button>
        </div>
        <div className="flex flex-col space-y-2 pt-2">
            <div className="flex space-x-1">
                <CheckBox size="xs" />
                <BaseSelectChipV3
                    title={t("method")}
                    data={Method}
                    renderItem={(item, index) =>
                        <ItemChip3 key={index}
                            showIcon={false}
                            checked={!!data.payments.payment_period  === item.id}
                            label={t(item.title)}
                            onChange={() => {
                                onChangePaymentPeriod(item);
                            }}
                        />
                    }
                />
            </div>
            <div className="flex space-x-1">
                <CheckBox size="xs" />
                <BaseSelectChipV3
                    title={t("point")}
                    data={Point}
                    renderItem={(item, index) =>
                        <ItemChip3 key={index}
                            showIcon={false}
                            checked={!!data.payments.payment_period === item.id}
                            label={t(item.title)}
                            onChange={() => {
                                onChangePaymentPeriod(item);
                            }}
                        />
                    }
                />
            </div>
            <div className="flex space-x-1">
                <CheckBox size="xs" />
                <BaseSelectChipV3
                    title={t("shipping_fee")}
                    data={ShipingFee}
                    renderItem={(item, index) =>
                        <ItemChip3 key={index}
                            showIcon={false}
                            checked={!!data.payments.payment_period === item.id}
                            label={t(item.title)}
                            onChange={() => {
                                onChangePaymentPeriod(item);
                            }}
                        />
                    }
                />

            </div>

        </div>


    </div>
})