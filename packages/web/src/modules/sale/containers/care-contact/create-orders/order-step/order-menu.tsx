import classNames from "classnames";
import { useCretateOrderProductContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

export const OrderMenu = observer(() => {
    const [t, i18n, ready] = useTranslation("order", { keyPrefix: 'create_order' });
    const { step, nextStep } = useCretateOrderProductContext();
    const dataMenu = [
        {
            value: "order",
            name: t("order"),
        },
        {
            value: "shipping",
            name: t("shipping"),
        },
        {
            value: "create_order",
            name: t("setup_payment"),
        },
        {
            value: "payment",
            name: t("payment"),
        }
    ]
    return <div className="w-full flex flex-row justify-center py-2">
        {dataMenu.map((item, index) =>
            <div key={index} className={classNames("flex flex-row items-center", { "text-blue-600": step === item.value })}>
                <button
                    disabled
                    onClick={() => {
                        if (step != "payment") {
                            nextStep(item.value as any)
                        }
                    }}
                    className="flex flex-row items-center">
                    <div className={classNames("w-4 h-4 rounded-full border justify-center items-center flex mr-1", { "bg-blue-600 text-white": step === item.value })}>
                        <span className="text-sm">{index + 1}</span>
                    </div>
                    <span>{item.name}</span>
                </button>
                {index !== 3 &&
                    <div className="w-10 h-[1px] bg-gray-500 mx-2" />
                }
            </div>
        )}
    </div>
})