import { observer } from "mobx-react";
import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ModalRenameConversation } from "./modal-rename-conversation";
interface IProps {
}
export const RenameConversation = observer(({ }: IProps) => {
    const [t] = useTranslation("chat");
    const modalRenameConversationRef = useRef<any>(null);

    return (
        <>
            <div
                onClick={() => modalRenameConversationRef.current?.open()}
                className="cursor-pointer flex flex-row items-center space-x-2 px-3 h-10">
                <IconBase icon={"edit-outline"} size={16} color={Colors.gray[700]} />
                <span className="font-medium">{t("rename_conversation")}</span>
            </div>
            <ModalRenameConversation ref={modalRenameConversationRef} />
        </>
    );
})
