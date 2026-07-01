import { getLastName, uuidToColor } from "core-common";
import { observer } from "mobx-react";
import { memo } from "react";
import { useTranslation } from "react-i18next";
import 'react-photo-view/dist/react-photo-view.css';
import { User, useVrmWsConnector } from "react-vrm-ws-connector";
interface IProps {
}


export const MemberInConversation = observer(({ }: IProps) => {
    const [t] = useTranslation("chat");
    const { activeConversation } = useVrmWsConnector();

    return (
        <div className="space-y-1">
            {activeConversation?.participants.map((user, index) => (
                <div key={index} className="flex flex-row items-center space-x-1 px-3">
                    <Avatar user={user} />
                    <span className="text-lmd font-medium">{user.name}</span>
                </div>
            ))}
        </div>
    );
})



const Avatar = memo(({ user }: { user: User }) => {
    if (user.avatar) {
        return <img src={user.avatar}
            className="w-[36px] h-[36px] rounded-full border flex-none"
        />
    }
    return (
        <div
            style={{ backgroundColor: uuidToColor(user.userId) }}
            className="w-[36px] h-[36px] rounded-full border text-white flex-none justify-center items-center flex">
            <span className="font-medium text-[20px]">{getLastName(user.name)?.charAt(0).toLocaleUpperCase()}</span>
        </div>
    )


}, (prev, next) => false)