import classNames from "classnames";
import { motion } from "framer-motion";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { useBusinessTypeContext } from "src/context/auth/type-business-context";
import { VALUE_TYPE_BUSINESS } from "src/model/select-type-model";
import { useStores } from "web-gateway-store";

export const SelectTypeStep1 = observer(() => {
    const [t,] = useTranslation("login");
    const { data, onStep1 } = useBusinessTypeContext()
    const { sessionStore } = useStores();

    const dataType = [
        { key: VALUE_TYPE_BUSINESS.OPTION_BUSINESS, label: t("option_business") },
        { key: VALUE_TYPE_BUSINESS.OPTION_HOUSEHOLD, label: t("option_household") },
        { key: VALUE_TYPE_BUSINESS.OPTION_FREEDOM, label: t("option_freedom") },
        { key: VALUE_TYPE_BUSINESS.OPTION_OTHER, label: t("option_other") },
    ];

    return <div className=" max-w-[491px] lg:max-h-[412px] pt-[50px] md:pb-20 xl:pt-[160px]">
        <span className=" font-medium text-xl md:text-[32px] md:leading-[40px]">
            {t("what_is_your_business_type")}
        </span>
        <div className=" pt-6 space-y-3 md:pt-8  md:space-y-4">
            {dataType.map((item, index) => (
                <motion.div
                    // variants={fadeIn("up", item.key == 1 ? 0.1 : item.key == 2 ? 0.2 : item.key == 3 ? 0.3 : 0.4)}
                    initial="hidden"
                    whileInView={"show"}
                    viewport={{ once: false, amount: 0.2 }}
                    onClick={() => data.valueRadio! = (item.key)}
                    key={index}
                    className={classNames("space-x-2 flex py-3 px-2.5 border border-green-100 rounded-md hover:border-green-300", { "border-green-300": data.valueRadio === item.key })}>
                    <input
                        type="radio"
                        id={item.label}
                        name="business_type"
                        value={item.key}
                        checked={data.valueRadio === item.key}
                        onChange={() => data.valueRadio = (item.key)}
                        className="accent-green-400 "
                    />
                    <label htmlFor={item.label}>{item.label}</label>
                </motion.div>
            ))}
        </div>
        <button
            onClick={() => onStep1()}
            className={classNames(
                "max-lg:w-full mb-[100px] mt-[50px]   py-1.5 px-4 border rounded-[4px] text-gray-400",
                { "text-green-400 border-green-400 hover:text-white hover:bg-green-400": data.valueRadio }
            )}>
            {t("continue")}
        </button>
    </div>
})