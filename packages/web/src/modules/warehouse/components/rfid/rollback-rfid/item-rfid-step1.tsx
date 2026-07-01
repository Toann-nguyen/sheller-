import { useRollbackRFIDContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
interface IProps {
    item: any;
}
export const ItemRollbackRFIDStep1 = observer(({ item }: IProps) => {
    const [t] = useTranslation("tag-rfid", { keyPrefix: "rollback" });
    const { data } = useRollbackRFIDContext();
    return <div className="w-full h-9 items-center flex flex-row">
        <span className="w-[25%] px-3">{item.tag_id}</span>
    </div>
});