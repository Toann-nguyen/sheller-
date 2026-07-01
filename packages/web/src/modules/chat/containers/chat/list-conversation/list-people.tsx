import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { useConversationContext } from "src/context/chat/conversation-context";
import { ItemPeople } from "../../../components/chat/list-conversation/item-people";
interface IProps {
    onNavigation?: (item) => void
}
export const ListPeople = observer(({ onNavigation }: IProps) => {
    const { data } = useConversationContext();
    const [t] = useTranslation("chat");
    return (
        <div className="w-full h-full flex flex-col overflow-y-auto" style={{ minHeight: 0 }}>
            {data?.list.map((item, index) =>
                <ItemPeople key={item.id} item={item} onNavigation={onNavigation} />
            )}
            {(!data?.list || data?.list.length === 0) &&
                <div className="w-full h-full flex justify-center items-center">
                    <span>{t("data_not_found")}</span>
                </div>
            }
        </div>
    );
})