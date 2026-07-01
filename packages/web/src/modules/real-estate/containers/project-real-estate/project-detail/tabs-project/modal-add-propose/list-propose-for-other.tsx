import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { CheckBox, DatePickerAnt, IconBase } from "web-components";

export const ListProposeForOther = () => {
    const { t } = useTranslation("real_estate", { keyPrefix: "detail" });

    return (
        <div className="flex flex-col gap-4 p-4">
            <div className="flex flex-col gap-2">
                <span className="font-medium text-lmd">{t("pretend")}</span>
                <div className="flex flex-row gap-2">
                    <div className="flex flex-row gap-1 items-center">
                        <span>{t("start")}</span>
                        <DatePickerAnt
                            className="p-0"
                            format="DD/MM/YYYY"
                            clearIcon={false}
                            placeholder={"dd/mm/yyyy"}
                            // minimumDate={moment().add('day', 1)}
                            value={undefined}
                            onChange={(date) => {
                            }}
                        />
                    </div>
                    <div className="flex flex-row gap-1 items-center">
                        <span>{t("end")}</span>
                        <DatePickerAnt
                            className="p-0"
                            format="DD/MM/YYYY"
                            clearIcon={false}
                            placeholder={"dd/mm/yyyy"}
                            // minimumDate={moment().add('day', 1)}
                            value={undefined}
                            onChange={(date) => {
                            }}
                        />
                    </div>
                    <CheckBox
                        label={t("not_determined")}
                        size="md"
                        primary
                        onChange={() => { }}
                        checked
                    />
                </div>
                <button className="flex flex-row gap-1 items-center">
                    <IconBase icon="add-outline" size={16} color={Colors.blue[400]} />
                    <span className="text-blue-400 text-lmd">{t("add_mining")}</span>
                </button>
            </div>
            <textarea 
            placeholder={t("enter_description")!}
            className="p-3 border border-gray-100 h-[120px]"
            />
        </div>
    )

}
