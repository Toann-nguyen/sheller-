import classNames from "classnames";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useManagerChatContext } from "src/context/chat/manager-chat-context";
import { IconBase } from "web-components";

export const TagMessage = observer(() => {
    const { cacheStore } = useCoreStores();
    const [t] = useTranslation("chat");
    const [isFull, setFull] = useState(true);
    const { data, updateConver } = useManagerChatContext();
    const onUpdateTag = (item) => {
        if (data?.detailConversation!.tags.find(x => x.id === item.id))
            data!.detailConversation!.tags = data?.detailConversation!.tags.filter(x => x.id != item.id)
        else {
            data!.detailConversation!.tags = [...data?.detailConversation?.tags || [], item];
        }
        updateConver(data?.detailConversation)
    }
    return (
        <div className="px-3 py-2 border-b">
            <div className="flex flex-row items-center justify-between">
                <span className="font-medium">{t("tag")}</span>
                <button onClick={() => setFull(!isFull)}>
                    <span className="text-blue-400 underline">{isFull ? t("full") : t("hidden")}</span>
                </button>
            </div>
            <div className="overflow-y-auto max-h-[300px]">
                <div className="flex flex-wrap gap-3">
                    {cacheStore.listTag.map((item, index) =>
                        <button key={index}
                            className={classNames("flex flex-row items-center space-x-1 rounded-full px-1",
                                // { "bg-": data?.detailConversation?.tags.find(x => x.id === item.id) }
                            )}
                            style={data?.detailConversation?.tags?.find(x => x.id === item.id) && { backgroundColor: item.color }}
                            onClick={() => onUpdateTag(item)}
                        >
                            <IconBase icon="tag-outline" size={16} color={data?.detailConversation?.tags?.find(x => x.id === item.id) ? "#fff" : item.color} />
                            <span style={data?.detailConversation?.tags?.find(x => x.id === item.id) ? { color: "#fff" } : { color: item.color }}>{!isFull ? item.name : item.short_name}</span>
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
})