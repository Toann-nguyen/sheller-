import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ButtonBase } from "web-components";

interface IProps {
    onChnageDisplayType: (type: string) => void
}

export const OrderSettinigScreen = observer(({ onChnageDisplayType }: IProps) => {
    const [t, i18n, ready] = useTranslation('general-setting');

    const handleComback = () => {
        onChnageDisplayType("general")
    }

    const onConfirm = () => {

    }

    return (
        <div className="w-full h-full flex flex-col">
            <div className="h-[48px] px-3 flex flex-row items-center border-b border-gray-100 ">
                <span className="text-llg font-medium">{t("order")}</span>
            </div>
            <div className="flex-1">

            </div>
            <div className="flex flex-row border-t border-gray-100 p-2 justify-end">
                <ButtonBase
                    size="small"
                    template="ActionBase"
                    onClick={() => handleComback()}
                    label={t("back") || ""}
                />
                <ButtonBase
                    size="small"
                    template="ActionBlue"
                    onClick={() => { }}
                    label={t("confirm") || ""}
                />
            </div>
        </div>
    )
})
