import { ManagerDeviceRFIDContext, ManagerDeviceRFIDContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase, IconBase, ImageView } from "web-components";

interface IProps {
}
export const ListDeviceRFID = observer(({ }: IProps) => {
    const [t] = useTranslation("tag-rfid", { keyPrefix: "manager_device_rfid" });
    const { data, setCreate, setItemUpdate } = useContext(ManagerDeviceRFIDContext) as ManagerDeviceRFIDContextType;

    return <div className="flex flex-col w-full">
        {data.map((item, index) =>
            <div key={index} className="flex flex-row hover:shadow-md group py-3 border-b px-4 space-x-3">
                {item.image_id ?
                    <ImageView id={item.image_id} className="w-[106px] h-[60px] flex-none object-contain border" />
                    :
                    <img src="https://t3.ftcdn.net/jpg/04/60/01/36/360_F_460013622_6xF8uN6ubMvLx0tAJECBHfKPoNOR5cRa.jpg"
                        className="w-[106px] h-[60px] object-contain border flex-none"
                    />
                }
                <div className="flex flex-col space-y-1 w-full">
                    <span className="text-llg font-medium">{item.name}</span>
                    <div className="flex flex-row w-full">
                        <div className="flex flex-col space-y-1 w-4/12">
                            <span className="text-gray-700">{item.address}</span>
                            <span className="text-gray-700">{item.position_block?.name}</span>
                        </div>
                        <div className="flex flex-col space-y-1 w-3/12 justify-center">
                            <span className="text-gray-700">Firmware: {item.firmware}</span>
                            <span className="text-gray-700">Serial: {item.seria}</span>
                        </div>
                        <div className="flex flex-row space-y-1 w-3/12 justify-between items-center pr-4">
                            <span className="text-gray-700">{item.ip_lan}</span>
                            <div>
                                <ButtonBase label={t("update")!} size="xs"
                                    template="ActionBlueOutline"
                                    onClick={() => {
                                        setCreate(true);
                                        setItemUpdate(item);
                                    }}
                                />
                            </div>
                        </div>
                        <div className="flex flex-row w-2/12 justify-between items-center ">
                            {String(item.status) == "0" ?
                                <span className="text-gray-700">{"Disconnect"}</span>
                                :
                                <span className="text-green-500">{'Active'}</span>
                            }

                            <button className="invisible group-hover:visible hover:text-red-300 text-gray-500">
                                <IconBase icon="delete-outline" size={16} color={"currentColor"} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        )}
        <div className="p-3">
            <ButtonBase
                template="ActionBlueNoBorder"
                iconLeft="add-outline"
                label={t("add_new")!}
                size="xs"
                onClick={() => { setCreate(true) }}
            />
        </div>
    </div>
})