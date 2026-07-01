import { useCreateContractssContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { CheckBox, IconBase, RadioGroup } from "web-components";
import './modal-setup-row-content.css';

interface IProps {
    onCloseModal: (value: boolean) => void;
}

export const ModalSetupRowContent = observer(({ onCloseModal }: IProps) => {
    const { data } = useCreateContractssContext();
    const [t,] = useTranslation("contracts")
    const dataCategories = [
        { label: t("categories_default"), value: 1 },
        { label: t("product_sevice"), value: 2 },
        { label: t("product"), value: 3 },
        { label: t("other"), value: 4 },
    ]
    const dataUnit = [
        { label: t("unit_default"), value: 1 },
        { label: t("unit"), value: 2 },
        { label: t("pcs"), value: 3 },
        { label: t("time"), value: 4 },
        { label: t("other"), value: 5 },
    ]
    return <div className=" w-full">
        <div className=" w-full  p-4 flex flex-row justify-between border-b">
            <span className=" text-llg font-medium">{t("setup_row")}</span>
            <button onClick={() => onCloseModal(false)}>
                <IconBase icon="close-outline" size={"20px"} />
            </button>
        </div>
        <div className=" pt-4 px-4 pb-[7px] font-medium ">{t("edit_title")}</div>
        <div className=" w-full p-4 border-b flex flex-row gap-x-3 ">
            <span className=" w-[88px] text-end">{t("categories")}</span>
            <RadioGroup
                vertical
                value={data.radio_category}
                onChange={(e) => data.radio_category = e}
                primary
                data={dataCategories}
            />
        </div>
        <div className=" w-full p-4 border-b flex flex-row gap-x-3 ">
            <span className="w-[88px] text-end">{t("unit")}</span>
            <div className=" w-1/3">
                <RadioGroup
                    vertical
                    primary
                    data={dataUnit}
                    value={data.radio_unit}
                    onChange={(e) => data.radio_unit = e}
                />
            </div>
            <CheckBox label={t("hidden_row")!} size="xs"
                primary checked={data.check_hidden_unit}
                onChange={(e) => data.check_hidden_unit = e}
            />
        </div>
    </div>
});