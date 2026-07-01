import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { AccountSetting } from "../containers/setting-chat/account-setting";

export const SettingChatScreen = observer(() => {
    const [t] = useTranslation("chat", { keyPrefix: "setting_chat" })

    return <div className="w-full h-full">
        <div className="h-[52px] items-center flex px-3 border-b border-gray-200" >
            <span className="font-medium">{t("setting")}</span>
        </div>
        <AccountSetting />
    </div>
})
