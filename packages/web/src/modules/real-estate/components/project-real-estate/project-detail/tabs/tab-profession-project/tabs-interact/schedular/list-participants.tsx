import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"
import { AvatarText, IconBase } from "web-components"

export const ListParticipants = () => {
    const { t } = useTranslation("real_estate", { keyPrefix: "modal_placing_appointment" })
    const fakePaticipants = [
        {
            id: Math.random(),
            name: "Abc",
            role: "Nhân viên sale"
        },
    ]

    return (
        <div className="flex flex-col w-full text-lmd text-gray-900 space-y-2 items-start">
            <div className="flex flex-col w-full">
                {fakePaticipants.map((item, index) => (
                    <div className="w-full gap-2 py-2 flex items-center border-b border-gray-100">
                        <AvatarText
                            size='sm'
                            id={item.id}
                            hasApproveIcon={false}
                            name={item.name}
                        />
                        <div className="flex flex-col gap-1">
                            <span className="font-medium text-lmd">{item.name}</span>
                            <span className="text-xs text-gray-500">{item.role}</span>
                        </div>
                    </div>
                ))}
            </div>
            <button className="text-lmd text-blue-400">
                <IconBase size={16} icon="add-outline" color={Colors.blue[400]} />
                {t("add")}
            </button>
        </div>
    )
}
