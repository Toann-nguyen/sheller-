import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ButtonIcon } from "web-components";

interface Iprops {
    onClose: () => void
}

export const Header = observer(({ onClose }: Iprops) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });

    return (
        <div className="flex flex-row px-3 items-center justify-between border-b border-gray-100">
            <span>{t("select_tracker")}</span>
            <ButtonIcon
                icon="close-outline"
                onClick={() => onClose()}
            />
        </div>
    )
})