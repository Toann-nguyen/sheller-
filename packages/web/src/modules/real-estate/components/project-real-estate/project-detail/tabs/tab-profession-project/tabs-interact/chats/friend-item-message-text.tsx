import classNames from "classnames";
import { DOMAIN_OMEET } from "core-config";
import { useCoreStores } from "core-store";
import { Emoji } from "emoji-picker-react";
import Linkify from "linkify-react";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Message } from "react-vrm-ws-connector";
import { Colors } from "web-assets";

interface IItemMessageProps {
    item: Message;
}

export const FriendItemMessageText = observer(({ item }: IItemMessageProps) => {
    const [t] = useTranslation("chat");
    const { sessionStore } = useCoreStores();

    const renderLink = ({ attributes, content }) => {
        const { href, ...props } = attributes;
        return <button
            onClick={() => { window.open(href, "_blank") }}
            style={{ cursor: "pointer", color: Colors.gray[700], textDecoration: "underline" }}>
            {content}
        </button>;
    };

    const renderLinkCall = ({ attributes, content }) => {
        const { href, ...props } = attributes;
        return <div className={classNames(" flex flex-col px-3 py-2 bg-gray-100 text-gray-700 rounded-[20px] max-w-[484px] space-y-1 mb-2",
        )}>
            <span>{t("call_invite")}</span>
            <button
                onClick={() => { window.open(href + "?name=" + sessionStore.profile?.username, "_blank") }}
                className="bg-blue-400 hover:bg-blue-600 text-white rounded-lg px-2 py-1"
            >
                <span>{t("join_call")}</span>
            </button>
        </div>
    }

    if (item.payload?.content === '1f44d') {
        return <div className="mb-2">
            <Emoji unified={item.payload?.content} />
        </div>
    }

    if (item.payload?.content?.includes(DOMAIN_OMEET)) {
        return <Linkify options={{ render: renderLinkCall }}>
            <div className="break-words">
                <span style={{ color: 'white' }}>{item.payload?.content}</span>
            </div>
        </Linkify>

    }

    return <div className="max-w-[484px] relative flex flex-col px-3 py-2 bg-gray-100 text-gray-900 rounded-[20px]">
        <Linkify options={{ render: renderLink }}>
            <span className="break-words">{item.payload?.content}</span>
        </Linkify>
    </div>
})
