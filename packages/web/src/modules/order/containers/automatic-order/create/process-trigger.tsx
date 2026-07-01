import { useCreateAutomaticOrderContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { CheckBox, RadioGroup } from "web-components";

export const ProcessTrigger = observer(() => {
    const [t, i18n, ready] = useTranslation('automatic-process-order')
    const { data, onSubmit, onUpdate, onClear, initDataUpdate } = useCreateAutomaticOrderContext()
    const dataWarehouseCheckbox = [
        { id: 1, label: t("check") },
        { id: 2, label: t("packing") },
        { id: 3, label: t("export") },
        { id: 4, label: t("notes_packages") },
        { id: 5, label: t("receiver_warehouse") },
    ]
    const dataPaymentCheckbox = [
        { id: 1, label: t("conlect_money_pos") },
        { id: 2, label: t("check_account") },
        { id: 3, label: t("check_COD_with_DVVC") }
    ]
    const dataShippingCheckbox = [
        { id: 1, label: t("hand_over") },
        { id: 2, label: t("check_shipping") },
        { id: 3, label: t("check_return") }
    ]
    const onSelect = (key) => {
        if (data.warehouse_action.includes(key)) {
            const updated = data.warehouse_action.filter(item => item !== key);
            data.warehouse_action = [...updated];
        } else {
            data.warehouse_action = [...data.warehouse_action, key];
        }
    };
    const onSelect1 = (key) => {
        if (data.payment_action.includes(key)) {
            const updated =data.payment_action.filter(item => item !== key);
           data.payment_action = [...updated];
        } else {
            data.payment_action = [...data.payment_action, key];
        }
    };
    const onSelect2 = (key) => {
        if (data.shipping_action.includes(key)) {
            const updated = data.shipping_action.filter(item => item !== key);
            data.shipping_action = [...updated];
        } else {
            data.shipping_action = [...data.shipping_action, key];
        }
    };
    return <div className="w-1/2 pt-3">
        <span className="font-medium">2.{t("trigger_process")}</span>
        <div className="py-2 flex ">
            <span>{t("trigger")}: </span>
            <div className="flex ">
                <RadioGroup vertical
                    value={data.is_trigger}
                    data={[
                        { label: t("order_now"), value: 0 },
                        { label: t("time"), value: 1 },
                    ]}
                    onChange={(value) => data.is_trigger = value}
                />
                <div className="pt-[25px] flex space-x-1">
                    <span>{t("on")} :</span> <input value={data.time} onChange={(e) => e.target.value} className="w-10 text-center text-md bg-transparent outline-none border-b" />
                    <span>{t("time_now")}</span>
                </div>
            </div>

        </div>
        <div className="pt-2">
            <span className="font-medium">4.{t("need_handle")}</span>
            <div className=" flex flex-col py-4">
                <span className="font-medium" >{t("at_warehouse")}:</span>
                <div className="flex flex-row space-x-3 pb-4">
                    {dataWarehouseCheckbox.map(x => (
                        <div className="flex flex-row items-center space-x-1" key={x.id}>
                            <CheckBox
                                primary
                                size="xs"
                                checked={data.warehouse_action.includes(x.id) ? true : false}
                                onChange={(e) => {
                                    onSelect(x.id);
                                }}
                            />
                            <span className="text-md text-gray-900">{x.label}</span>
                        </div>
                    ))}
                </div>
                {/* {data.err_warehouse && <span className="text-red-400 text-lsm">  {t(data.err_warehouse!)}</span>} */}
                <span className="font-medium">{t("pay")}:</span>
                <div className="flex flex-row space-x-3 pb-4">
                    {dataPaymentCheckbox.map(x => (
                        <div className="flex flex-row items-center space-x-1" key={x.id}>
                            <CheckBox
                                primary
                                size="xs"
                                checked={data.payment_action.includes(x.id) ? true : false}
                                onChange={(e) => {
                                    onSelect1(x.id);
                                }}
                            />
                            <span className="text-md text-gray-900">{x.label}</span>
                        </div>
                    ))}
                </div>
                {/* {data.err_payment && <span className="text-red-400 text-lsm">  {t(data.err_payment!)}</span>} */}
                <span className="font-medium">{t("shipping")}:</span>
                <div className="flex flex-row space-x-3 pb-4">
                    {dataShippingCheckbox.map(x => (
                        <div className="flex flex-row items-center space-x-1" key={x.id}>
                            <CheckBox
                                primary
                                size="xs"
                                checked={data.shipping_action.includes(x.id) ? true : false}
                                onChange={(e) => {
                                    onSelect2(x.id);
                                }}
                            />
                            <span className="text-md text-gray-900">{x.label}</span>
                        </div>
                    ))}

                </div>
                {/* {data.err_shipping && <span className="text-red-400 text-lsm">  {t(data.err_shipping!)}</span>} */}
            </div>
        </div>
    </div>

})