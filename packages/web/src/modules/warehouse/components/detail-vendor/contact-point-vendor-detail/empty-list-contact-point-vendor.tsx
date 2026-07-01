import { ContactPointVendorContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ModalCreateContactPointVendorDetail } from "../../../containers/vendor-detail/contact-point-vendor-detail/create-contact-point-vendor-detail/modal-create-contact-point-vendor-detail";

interface Iprops {
    context: any
}

export const EmptyListContactPointVendor = observer(({ context }: Iprops) => {
    const [t] = useTranslation('vendor', { keyPrefix: 'detail' });
    const { isCreate, setCreate } = useContext(context) as ContactPointVendorContextType;

    return (
        <div className="w-full h-[350px] flex flex-col items-center justify-center gap-3">
            <IconBase icon='profile-outline' size={60} color={Colors.gray[300]} />
            <span className="text-lmd text-gray-500">{t('there_are_no_contact_point_yet')}</span>
            <button
                onClick={() => {
                    console.log("CREATE", isCreate)
                    setCreate(true)
                }}
                className="rounded-sm border border-blue-600 px-3 py-2"
            >
                <span className="text-md text-blue-600 ">{t("add_contact_point")}</span>
            </button>

            {isCreate && <ModalCreateContactPointVendorDetail open={isCreate} setOpen={setCreate} context={context}/>}
        </div>

    )
})