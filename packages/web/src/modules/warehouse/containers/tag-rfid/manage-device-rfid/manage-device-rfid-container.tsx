import { CreateDeviceRFIDContextProvider, ManagerDeviceRFIDContext, ManagerDeviceRFIDContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase, IconBase } from "web-components";
import { CreateDeviceRFID } from "./create-device-rfid/create-device-rfid";
import { ListDeviceRFID } from "./list-device-rfid";
import { SearchBarDeviceRFID } from "./toolbar-search-device-rfid";

interface IProps {
    close: () => void;
}
export const ManageDeviceRFID = observer(({ close }: IProps) => {
    const [t] = useTranslation("tag-rfid", { keyPrefix: "manager_device_rfid" });
    const { total, isCreate, setCreate } = useContext(ManagerDeviceRFIDContext) as ManagerDeviceRFIDContextType;
    if (isCreate) {
        return <CreateDeviceRFIDContextProvider>
            <CreateDeviceRFID close={close} />
        </CreateDeviceRFIDContextProvider>
    }
    return <div className="flex flex-col w-full h-[600px] rounded">
        <div className="flex flex-row h-[52px] px-3 w-full items-center justify-between border-b">
            <span className="font-medium text-llg">{t("name")}</span>
            <button onClick={close}>
                <IconBase icon="close-outline" size={16} />
            </button>
        </div>
        <SearchBarDeviceRFID />
        <div className="w-full h-full flex flex-col min-h-0">
            {total > 0 &&
                <ListDeviceRFID />
            }
            {total == 0 &&
                <div className="flex flex-col items-center justify-center h-full">
                    <span className="text-lg text-gray-700">{t("no_data")}</span>
                    <ButtonBase onClick={() => setCreate(true)}
                        label={t("add_new")!} template="ActionBlueOutline" size="xs"
                        iconLeft="add-outline"
                    />
                </div>
            }
        </div>
        <div className="border-t h-[52px] flex flex-row items-center justify-end px-3">
            <ButtonBase onClick={close}
                iconLeft="close-outline" label={t("close")!} template="ActionBlue" size="xs" />
        </div>
    </div>
})