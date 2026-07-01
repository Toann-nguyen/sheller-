import { ManagerDeviceRFIDContext, ManagerDeviceRFIDContextType, useCreateDeviceRFIDContext } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, IconBase, Toast } from "web-components";
import { ContentCreateDeviceRFID } from "./content-create-device-rfid";

interface IProps {
    close: () => void;
}
export const CreateDeviceRFID = observer(({ close }: IProps) => {
    const [t] = useTranslation("tag-rfid", { keyPrefix: "create_device_rfid" });
    const { setCreate, onRefresh, itemUpdate } = useContext(ManagerDeviceRFIDContext) as ManagerDeviceRFIDContextType;
    const { onCreate, onUpdate } = useCreateDeviceRFIDContext()
    const handleCreate = async () => {
        showLoading();
        let res = await onCreate();
        hideLoading();
        if (res.status) {
            Toast(t("create_success"), "success")
            setCreate(false);
            onRefresh();
        } else {
            Toast(res.message!, "error");
        }
    }
    const handleUpdate = async () => {
        showLoading();
        let res = await onUpdate();
        hideLoading();
        if (res.status) {
            Toast(t("update_success"), "success")
            setCreate(false);
            onRefresh();
        } else {
            Toast(res.message, "error");
        }
    }
    return <div className="flex flex-col w-full h-[600px] rounded">
        <div className="flex flex-row h-[52px] px-3 w-full items-center justify-between border-b">
            <span className="font-medium text-llg">{t("name")}</span>
            <button onClick={close}>
                <IconBase icon="close-outline" size={16} />
            </button>
        </div>
        <div className="w-full h-full flex flex-col min-h-0 p-3">
            <ContentCreateDeviceRFID />
        </div>
        <div className="border-t h-[52px] space-x-2 flex flex-row items-center justify-end px-3">
            <ButtonBase onClick={() => setCreate(false)}
                label={t("back")!} template="ActionBgNone" size="xs"
            />
            <ButtonBase onClick={() => setCreate(false)}
                label={t("connect")!} template="ActionBlueOutline" size="xs"
            />
            {itemUpdate ?
                <ButtonBase onClick={handleUpdate}
                    iconLeft="save-outline"
                    label={t("update")!} template="ActionBlue" size="xs"
                /> :
                <ButtonBase onClick={handleCreate}
                    iconLeft="add-outline"
                    label={t("add_new")!} template="ActionBlue" size="xs"
                />
            }

        </div>
    </div>
})