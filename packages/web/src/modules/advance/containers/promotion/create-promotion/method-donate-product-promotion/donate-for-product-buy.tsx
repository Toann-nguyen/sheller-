
import { useCreatePromotionsContext } from "core-modules"
import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"
import { CheckBox } from "web-components"
import { SelectProductPromotionContainer } from "web-container"

export const DonateForProductBuy = observer(() => {
    const [t,] = useTranslation("promotion");
    const { data } = useCreatePromotionsContext();
    const handleAddInput = () => {
        const p = [...data.discount_product!];
        const newId = data.discount_product!.length + 1;
        p.push({ id: newId, minimum: 0 });
        data.discount_product = p
    };
    const handleRemove = (id) => {
        const update = data.discount_product!.filter((field) => field.id !== id);
        data.discount_product = update
    };
    return <div className="w-full ">
        <CheckBox label={t("check")!} size="xs" />
        <div className="w-full flex flex-col space-y-4">
          {data.discount_product!.map((item) => (
            <div key={item.id} className="w-full flex flex-col bg-gray-50">
                <div className="w-full flex flex-col">
                    <div className="w-full flex flex-row justify-between border-b font-medium p-3 ">
                        <span>{t("product_buy")} </span>
                        <span className="pr-24">{t("qty")} </span>
                    </div>
                    <div className="w-full flex flex-row justify-between border-b  p-3 ">
                        <SelectProductPromotionContainer />
                        <div className=" w-1/6 flex justify-center space-x-2">
                            <input
                                value={0}
                                className={`focus:outline-none bg-transparent focus:ring-2 
            focus:ring-transparent text-black text-md border-b text-center
            h-6 w-[70px] hover:none`}
                            />
                            <span>{t("unit")}</span>
                        </div>
                    </div>
                    <div className="w-full flex flex-row justify-between border-b font-medium p-3 ">
                        <span>{t("product_donate")} </span>
                        <span className="pr-24">{t("qty")} </span>
                    </div>
                    <div className="w-full flex flex-row justify-between border-b  p-3 ">
                        <SelectProductPromotionContainer />
                        <div className=" w-1/6 flex justify-center space-x-2">
                            <input
                                value={0}
                                className={`focus:outline-none bg-transparent focus:ring-2 
            focus:ring-transparent text-black text-md border-b text-center
            h-6 w-[70px] hover:none`}
                            />
                            <span>{t("unit")}</span>
                        </div>
                    </div>
                </div>
                {data.discount_product!.length > 1 && <button onClick={() => handleRemove(item.id)} className="p-3 text-start font-medium text-red-400">{t("delete_check")}</button>}
            </div>
        ))}  
        </div>
      <button onClick={() => handleAddInput()} className="pt-3 w-28 text-blue-400 border-b border-blue-400">+{t("add")}</button>
    </div>
})