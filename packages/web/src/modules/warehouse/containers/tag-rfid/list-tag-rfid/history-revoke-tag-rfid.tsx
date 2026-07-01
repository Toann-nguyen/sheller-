import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ButtonBase, IconBase } from "web-components";

import { RevokeRFIDListHistory } from "./history-revoke-tag/revoke-list-rfid-history";
interface IProps {
    close: () => void;
}
export const HistoryRevokeTagRFID = observer(({ close }: IProps) => {
    const [t] = useTranslation("tag-rfid", { keyPrefix: "history_revoke" });

    return <div className="flex flex-col w-full h-[600px] rounded">
        <div className="flex flex-row h-[52px] px-3 w-full items-center justify-between border-b">
            <span>{t("name")}</span>
            <button onClick={close}>
                <IconBase icon="close-outline" size={16} />
            </button>
        </div>
        <div className="w-full h-full flex flex-col min-h-0">
            <RevokeRFIDListHistory close={close} />
        </div>
        <div className="border-t h-[52px] flex flex-row items-center justify-end px-3">
            <ButtonBase onClick={close}
                iconLeft="close-outline" label={t("close")!} template="ActionBlue" size="xs" />
        </div>
    </div>
})