import { ListTemplateRFIDContextType } from "core-modules";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase } from "web-components";

interface IProps {
    context: any;
}
export const HeaderTemplateRFID = ({ context }: IProps) => {
    const [t] = useTranslation("tag-rfid", { keyPrefix: "modal_template" });
    const { isCreate, setCreate } = useContext(context) as ListTemplateRFIDContextType;
    return <div className="flex flex-row items-center justify-end px-3 border-b w-full py-2 space-x-2">
        <ButtonBase
            iconLeft='add-outline'
            label={t('create') || ''}
            size='xs'
            onClick={() => setCreate(true)}
            template="ActionBlueOutline"
        />
    </div>
}