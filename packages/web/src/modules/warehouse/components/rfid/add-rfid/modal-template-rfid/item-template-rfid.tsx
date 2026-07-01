import { ListTemplateRFIDContextType } from "core-modules";
import { dataRFIDMaterial, dataRFIDTag, dataRFIDTagType } from "core/src/based/servers/params/create-rfid.param";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, IconBase, ImageView } from "web-components";

interface IProps {
    item: any;
    context: any;
}
export const ItemTemplateRFID = ({ item, context }: IProps) => {
    const [t] = useTranslation("tag-rfid", { keyPrefix: "add" });
    const { setItemUpdate, setCreate } = useContext(context) as ListTemplateRFIDContextType;
    return <div className="flex flex-row group items-center px-3 border-b w-full py-2 space-x-2">
        {item.image_id ?
            <ImageView id={item.image_id} className="w-[78px] h-[44px] object-cover flex-none" />
            :
            <div className="w-[78px] h-[44px] object-cover bg-gray-50 flex-none" />
        }
        <div className="flex flex-col w-full">
            <span className="font-medium">{item.name}</span>
            <div className="flex flex-row gap-x-10 items-center">
                <span className="text-gray-500 text-xs">
                    {item.long}x{item.width}x{item.height}
                </span>
                <span className="text-xs text-gray-500">{dataRFIDMaterial.find(x => String(x.id) === item.material) ? t(dataRFIDMaterial.find(x => String(x.id) === item.material)?.name!) : ""}</span>
                <span className="text-xs text-gray-500">{dataRFIDTagType.find(x => String(x.id) === item.type_tag) ? dataRFIDTagType.find(x => String(x.id) === item.material)?.name : ""}</span>
                <span className="text-xs text-gray-500">{dataRFIDTag.find(x => String(x.id) === item.tag) ? dataRFIDTag.find(x => String(x.id) === item.tag)?.name : ""}</span>

            </div>

        </div>
        <div className="flex flex-row space-x-4 flex-none">
            <ButtonBase template="ActionBlueOutline" size="xs"
                label={t("update")!}
                className="invisible group-hover:visible"
                onClick={() => {
                    setItemUpdate(item);
                    setCreate(true);
                }}
            />
            <button>
                <IconBase icon="delete-outline" size={16} color={Colors.gray[500]} />
            </button>
        </div>

    </div>
}