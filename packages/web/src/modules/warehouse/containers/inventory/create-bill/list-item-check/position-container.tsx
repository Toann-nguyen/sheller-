import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

export const PositionContainer = () => {
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: 'create_inventory' });
    return (
        <div className="w-full h-[190px] flex flex-col space-y-2 items-center justify-end pb-5">
            <IconBase icon="location-outline" size={"40px"} color={Colors.gray[300]} />
            <span className="text-lxs text-gray-400">{t("not_have_position_to_check")}</span>
        </div>
    )
}

