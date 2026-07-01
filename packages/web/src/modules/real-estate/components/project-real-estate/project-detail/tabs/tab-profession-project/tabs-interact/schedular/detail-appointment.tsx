import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"
import { CheckBox, IconBase, InputCKediter, InputEditing, RadioGroup2 } from "web-components"

export const DetaiLAppointment = () => {
    const [t] = useTranslation('real_estate', { keyPrefix: 'modal_placing_appointment' })

    const listReadioGroups = [
        {
            value: "1",
            label: t('survey'),
            icon: "estateplanning-outline"
        },
        {
            value: "1",
            label: t('call_back'),
            icon: "callback-outline"
        },
        {
            value: "1",
            label: t('appointment'),
            icon: "facetoface"
        },
        {
            value: "1",
            label: t('task'),
            icon: "task-outline"
        },
        {
            value: "1",
            label: t('meeting'),
            icon: "meeting-outline"
        },
        {
            value: "1",
            label: t('other'),
            icon: "star-outline"
        },
    ]

    return (
        <div className="py-1.5 h-full flex flex-col gap-2">
            <CheckBox
                size="md"
                onChange={() => { }}
                checked={false}
                label={t('online_meeting')!}
            />
            <div className="flex flex-none flex-row items-center">
                <div className="w-7 h-7 text-center">

                <IconBase icon="location-outline" size={16} color={Colors.gray[700]} />
                </div>
                <InputEditing
                    value=""
                    onChange={() => { }}
                    placeholder={t("add_location") || ""}
                />
            </div>
            <div className="flex-none">
                 <RadioGroup2
                    data={listReadioGroups}
                    size="medium"
                    onChange={() => { }} 
                 
                 />
            </div>
            <div className="h-full bg-red-50">
                <InputCKediter 
                className=""
                value=""
                onChange={() => { }}
                />
            </div>
        </div>
    )
}
