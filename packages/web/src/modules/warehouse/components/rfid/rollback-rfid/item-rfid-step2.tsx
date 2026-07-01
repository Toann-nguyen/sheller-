import { mdiCheckCircleOutline } from "@mdi/js";
import { Icon } from "@mdi/react";
import classNames from "classnames";
import { useRollbackRFIDContext } from "core-modules";
import { RollbackRFIDItemModel } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { CheckBox } from "web-components";
interface IProps {
    item: RollbackRFIDItemModel;
}
export const ItemRollbackRFIDStep2 = observer(({ item }: IProps) => {
    const [t] = useTranslation("tag-rfid", { keyPrefix: "rollback" });
    const { data } = useRollbackRFIDContext();
    let checkItem = data.tagsCheck?.find(tag => tag.tag_id === item.tag_id);
    return <div className={classNames("w-full h-9 items-center flex flex-row",
        { "bg-orange-50": checkItem == undefined }
    )}>
        <div className="w-[20%] items-center flex flex-row flex-none px-3">
            <CheckBox size="xs" checked={item.isSelect}
                onChange={(value) => { item.isSelect = value }}
            />
            <span>{item.tag_id}</span>
        </div>
        <div className="w-[10%] flex justify-center flex-none px-3">
            <button onClick={() => { item.is_revoke = item.is_revoke === 1 ? 0 : 1 }}>
                <Icon path={mdiCheckCircleOutline} size={"16px"} color={item.is_revoke ? Colors.green[500] : Colors.gray[500]} />
            </button>
        </div>
        <div className="w-[10%] flex-none px-3">
            <input placeholder={t("enter")!}
                value={item.quality}
                onChange={(e) => { item.quality = e.target.value }}
                className="w-full border-b border-gray-300 focus:outline-none bg-transparent"
            />
        </div>
        {checkItem == undefined ?
            <span className="px-3">{t('tag_not_found')}</span>
            :
            <>
                <span className="w-[15%] flex-none px-3">{moment(item.rfid_allocation_date).format('DD/MM/YYYY')}</span>
                <span className="w-[15%] flex-none px-3">{item.rfid_allocation_code}</span>
                <span className="w-[15%] flex-none px-3">{item.rfid_import_code}</span>
                <span className="w-[15%] flex-none px-3">{moment(item.rfid_import_date).format('DD/MM/YYYY')}</span>
            </>
        }
    </div>
});