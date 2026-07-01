import { IUser } from "core-model";
import { useChatPrivateContext } from "core-modules";
import { OmeetAPI } from "core-server";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, IconBase } from "web-components";
import { SelectUserChat } from "./select-user-chat";
interface IProps {

}
export const AddConversationPrivate = observer(({ }: IProps) => {
    const [t] = useTranslation("chat");
    const [users, setUsers] = useState<IUser[]>([]);
    const { data } = useChatPrivateContext();

    const onAddConversation = async () => {
        let userIds = users.map(x => x.id!);
        showLoading();
        let res = await OmeetAPI.addConversation({ user_ids: userIds, });
        hideLoading();
        if (res.Status) {
            setUsers([]);
            data!.isAddConversation = false;
            data!.refreshConversation++;
        }
    }

    return (
        <div className="flex flex-col w-full">
            <div className="flex-none px-3 py-2 flex flex-row items-center justify-between gap-x-2 border-b">
                <div className="flex flex-row items-center gap-2 w-full">
                    <span className="flex-none">{t('to')}:</span>
                    <div className="flex flex-wrap gap-2 py-2 items-center">
                        {users.map((item, index) => (
                            <div key={index} className="cursor-pointer bg-blue-50 items-center h-7 pl-2.5 flex flex-row flex-none rounded-full border border-blue-200 text-blue-600">
                                <span className="flex flex-none">{item.fullname}</span>
                                <div
                                    onClick={() => {
                                        setUsers(users.filter(x => x.id !== item.id))
                                    }}
                                    className="cursor-pointer w-7 h-7 flex justify-center items-center">
                                    <IconBase icon="close-outline" size={16} color={Colors.blue[600]} />
                                </div>
                            </div>
                        ))}
                        <SelectUserChat
                            onSelect={(item) => {
                                setUsers([...users, item])
                            }}
                            excludeIds={users.map(x => x.id!)}
                        />
                    </div>
                </div>
                <ButtonBase label={t('start')!}
                    template="ActionBlueOutline" size="xs"
                    iconLeft="send-outline"
                    className="flex-none"
                    onClick={onAddConversation}
                />
            </div>
        </div>
    )
});