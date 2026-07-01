import { Dropdown } from "antd"
import moment from "moment"
import { useState } from "react"
import { useTranslation } from "react-i18next"
import { SelectTimeZoneV2 } from "src/based/containers/select-timezone-v2"
import { CheckBox, DatePickerAnt, IconBase, InputEditing, TimePickerAnt } from "web-components"
import { TabDetailAppointment } from "./tab-detail-appointment"
import { TabParticipants } from "./tab-participants"



export const ModalPlacingScheduleContent = () => {
    const { t } = useTranslation("real_estate", { keyPrefix: 'modal_placing_appointment' })
    const [frequency, setFrequency] = useState("1")
    const option = [
        { label: t("no_repeat"), value: "1" },
        { label: t("no_repeat"), value: "2" },
        { label: t("no_repeat"), value: "3" },
    ]

    return (
        <div className="flex flex-col w-full h-full py-4 px-4 space-y-2 text-gray-900">
            <div className="w-2/3">
                <InputEditing
                    value=""
                    onChange={() => { }}
                    placeholder={t('subject')!}
                />
            </div>
            <div className="flex flex-row space-x-3 w-full items-center text-gray-700">
                <div className="flex flex-row items-center gap-2" >
                    <div className="flex flex-col  bg-gray-50 py-2 px-2.5">
                        <DatePickerAnt
                            picker={"date"}
                            format={"DD/MM/YYYY"}
                            onChange={(value) => {
                            }}
                            minimumDate={moment()}
                            value={moment()}
                            className='rounded-none bg-transparent'
                        // inputRender={renderCustomValueDisplay}
                        />
                    </div>
                    <div className="flex flex-col  bg-gray-50 py-2 px-2.5">
                        <TimePickerAnt
                            format={"HH:mm"}
                            minuteStep={15}
                            onChange={(value) => {
                            }}
                            minimumDate={moment()}
                            needConfirm={false}
                            value={moment()}
                            className='px-0.5 rounded-none w-[45px] py-0 bg-transparent'
                        />
                    </div>
                </div>
                <div>{t('to')}</div>
                <div className="flex flex-col  bg-gray-50 py-2 px-2.5">
                    <DatePickerAnt
                        picker={"date"}
                        format={"DD/MM/YYYY"}
                        onChange={(value) => {
                        }}
                        minimumDate={moment()}
                        value={moment()}
                        className='px-0.5 rounded-none w-[80px] py-0 bg-transparent'
                    // inputRender={renderCustomValueDisplay}
                    />
                </div>
                <div className="flex flex-col  bg-gray-50 py-2 px-2.5">
                    <TimePickerAnt
                        format={"HH:mm"}
                        minuteStep={15}
                        onChange={(value) => {
                        }}
                        minimumDate={moment()}
                        needConfirm={false}
                        value={moment()}
                        className='px-0.5 rounded-none w-[45px] py-0 bg-transparent'
                    />
                </div>
                <div className="flex flex-row items-center space-x-2">
                    <span className="flex-none">{t('time_zone')!}</span>
                        <SelectTimeZoneV2
                            placeholder={t("select_tiem_zone")!}
                            onSelect={(item) => {
                            }}
                            value={""}
                        />
                </div>
            </div>
            <div className="flex flex-row space-x-3 items-end">
                <CheckBox
                    size="md"
                    onChange={() => { }}
                    checked={false}
                    label={t('full_day')!}
                />
                <div className="h-auto flex flex-col items-center">
                    <Dropdown
                        trigger={['click']}
                        menu={{
                            items: option as any,
                            selectable: true,
                            defaultSelectedKeys: [option[0]?.value],
                            onClick: (item) => {
                            }
                        }}
                    >
                        <div className='flex flex-row space-x-1 py-1 items-center border-b border-gray-200'>
                            <span>{option.find(x => x.value === frequency)?.label}</span>
                            <IconBase icon="arrowdown" size={"16"} color="curretColor" />
                        </div>
                    </Dropdown>
                </div>
            </div>
            <div className="flex flex-row h-full gap-4">
                <div className="flex flex-[3]">
                    <TabDetailAppointment />
                </div>
                <div className="flex flex-1">
                    <TabParticipants />
                </div>
            </div>
        </div>
    )
}
