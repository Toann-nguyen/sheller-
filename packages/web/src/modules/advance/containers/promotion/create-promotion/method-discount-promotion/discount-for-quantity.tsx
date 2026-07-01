
import { useCreatePromotionsContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { SelectProductPromotionContainer } from "web-container";

export const DiscountForQuantity = observer(() => {
    const [t, i18n, ready] = useTranslation('promotion');
    const { data } = useCreatePromotionsContext();
    const handleAddInput = () => {
        const newInputFields = [...data.discount_product!];
        const newId = data.discount_product!.length + 1;
        newInputFields.push({ id: newId, minimum: 0 });
        data.discount_product = newInputFields
    };
    const handleRemove = (id) => {
        const updatedInputFields = data.discount_product!.filter((field) => field.id !== id);
        data.discount_product = updatedInputFields
    };
    return <div className="pt-5 w-full flex flex-col">
        <div className="w-full flex p-2 bg-gray-100 font-medium">
            <span className="w-1/2">{t("product_buy")}</span>
            <span className="w-1/6 text-center">{t("qty_form")}</span>
            <span className="w-1/6 text-center">{t("qty_to")}</span>
            <span className="w-1/6 text-center">{t("%")} (%)</span>
        </div>
        {data.discount_product!.map((item) => (
            <div key={item.id} className="w-full  flex items-center group2 border-b">
                <div className="w-1/2 p-3  ">
                    <SelectProductPromotionContainer />
                </div>
                <div className="w-1/6 h-10 flex justify-center space-x-2">
                    <input
                        value={0}
                        className={`focus:outline-none bg-transparent focus:ring-2 
            focus:ring-transparent text-black text-md border-b text-center
            h-6 w-[70px] hover:none`}
                    />
                    <span>{t("unit")}</span>
                </div>
                <div className="w-1/6 h-10 flex justify-center space-x-2">
                    <input
                        value={0}
                        className={`focus:outline-none bg-transparent focus:ring-2 
            focus:ring-transparent text-black text-md border-b text-center
            h-6 w-[70px] hover:none`}
                    />
                    <span>{t("unit")}</span>
                </div>
                <div className="w-1/6 h-10 flex justify-center space-x-2">
                    <input
                        value={0}
                        className={`focus:outline-none bg-transparent focus:ring-2 
            focus:ring-transparent text-black text-md border-b text-end
            h-6 w-[100px] hover:none`}
                    />
                </div>
                {data.discount_product!.length > 1 &&
                    <div className="group2-hover:visible invisible" onClick={() => handleRemove(item.id)}>
                        <IconBase icon="delete-outline" size={"16px"} color={Colors.gray[500]} />
                    </div>}
            </div>
        ))}
        <button onClick={() => handleAddInput()} className="pt-3 w-28 text-blue-400 border-b border-blue-400">+{t("add")}</button>
    </div>
})