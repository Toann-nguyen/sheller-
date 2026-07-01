import { observer } from "mobx-react";
import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ModalNicknameConversation } from "./modal-change-nickname-conversation";
interface IProps {
}
export const ChangeNicknameConversation = observer(({ }: IProps) => {
    const [t] = useTranslation("chat");
    const modalNicknameConversationRef = useRef<any>(null);

    return (
        <>
            <div
                onClick={() => modalNicknameConversationRef.current?.open()}
                className="cursor-pointer flex flex-row items-center space-x-2 px-3 h-10">
                <IconBase icon={"addnewchat-outline"} size={16} color={Colors.gray[700]} />
                <span className="font-medium">{t("change_nickname")}</span>
            </div>
            <ModalNicknameConversation ref={modalNicknameConversationRef} />
        </>
    );
})
