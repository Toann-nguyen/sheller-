import { useTranslation } from "react-i18next"
import { Message } from "react-vrm-ws-connector"

interface ItemMessageDeleteProps {
    item: Message
}

export const ItemMessageDelete = ({ item }: ItemMessageDeleteProps) => {
    const [t] = useTranslation("chat")
    return <div className="rounded-[20px] bg-gray-100 px-3 py-2 mb-2">
        <span className="text-gray-500 italic">{t("message_deleted")}</span>
    </div>
}