import { ContactPointVendorContextType } from "core-modules"
import { observer } from "mobx-react"
import { useContext } from "react"
import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"
import { IconBase } from "web-components"
interface Iprops {
    context: any
}
export const ButtonAddNewContactPointVendor = observer(({ context }: Iprops) => {
    const [t] = useTranslation('vendor', { keyPrefix: 'detail' });
    const { data, isCreate, setCreate } = useContext(context) as ContactPointVendorContextType;

    return (
        <>
            {data?.length > 0 && <button
                className="p-3 flex gap-1.5 items-center"
                onClick={() => setCreate(true)}
            >
                <IconBase icon='add-outline' size={12} color={Colors.blue[400]} />
                <span className="text-md text-blue-400">{t("add")}</span>
            </button>}</>
    )
})