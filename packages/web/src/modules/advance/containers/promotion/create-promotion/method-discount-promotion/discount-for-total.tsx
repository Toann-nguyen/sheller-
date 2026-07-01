import { useCreatePromotionsContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase, InputEditing } from "web-components";

export const DiscountForTotal = observer(() => {
    const [t, i18n, ready] = useTranslation('promotion');
    const { data } = useCreatePromotionsContext();
    const handleAddInput = () => {
        const newInputFields = [...data.discount_total!];
        const newId = data.discount_total!.length + 1;
        newInputFields.push({ id: newId, form: 0 });
        data.discount_total = newInputFields
    };
    const handleRemoveInput = (id) => {
        const updatedInputFields = data.discount_total!.filter((field) => field.id !== id);
        data.discount_total = updatedInputFields
    };
    const handleInputChange = (id, value) => {
        const updatedInputFields = data.discount_total!.map((field) =>
            field.id === id ? { ...field, value } : field
        );
        data.discount_total = updatedInputFields
    };

    return <div className="w-full pt-3 space-y-2">
        {data.discount_total!.map((field) => (
            <div key={field.id} className="w-full  flex  flex-col items-center ">
                <div className="w-full  flex  items-center group2 space-x-4">
                    <span>{t("value_form")} (VND): </span>
                    <div className="w-[200px]">
                        <InputEditing
                            className='w-20 text-end  placeholder:text-md placeholder:text-gray-500'
                        // value={field.form}
                        // onChange={(e) => handleInputChange(field.id, e)}
                        />
                    </div>
                    <span>{t("to")} (VND): </span>
                    <div className="w-[200px]">
                        <InputEditing
                            className='w-20 text-end placeholder:text-md placeholder:text-gray-500'
                        // value={field.form}
                        // onChange={(e) => handleInputChange(field.id, e)}
                        />
                    </div>
                    <div className="w-ful flex ml-10">
                        <span className="w-[150px]">{t("%")} (%): </span>
                        <InputEditing
                            className='w-20 text-end placeholder:text-md placeholder:text-gray-500'
                        // value={field.form}
                        // onChange={(e) => handleInputChange(field.id, e)}
                        />
                    </div>
                    {data.discount_total!.length > 1 &&
                        <button onClick={() => handleRemoveInput(field.id)}
                            className="group2-hover:visible invisible">
                            <IconBase icon="delete-outline" size={"14px"} color={Colors.gray[500]} />
                        </button>
                    }
                </div>
            </div>
        ))}
        <button onClick={() => handleAddInput()} className="text-blue-400 border-b border-blue-400">+{t("add")}</button>
    </div>
})