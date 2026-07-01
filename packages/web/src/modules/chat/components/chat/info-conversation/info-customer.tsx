import { observer } from "mobx-react";
import moment from "moment";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useManagerChatContext } from "src/context/chat/manager-chat-context";
import { CollapseExtend, DatePickerAnt, InputEditing, RadioGroup } from "web-components";
interface IProps {
}
export const InfoCustomer = observer(({  }: IProps) => {
    const [t] = useTranslation("chat");
    const [isMore, setMore] = useState<boolean>(false);
    const { data } = useManagerChatContext();
    
    return (
        <div className="flex flex-col overflow-y-auto w-full h-full">
            <div className="px-5 py-3 space-y-2 ">
                <div className="flex flex-row items-center space-x-3">
                    <span className="w-[40px] flex-none font-medium text-right">{t("name")}:</span>
                    <InputEditing placeholder={t("enter_name")!}
                        value={data?.detailCustomer?.fullname}
                    />
                </div>
                <div className="flex flex-row items-center space-x-3">
                    <span className="w-[40px] flex-none font-medium text-right">{t("email")}:</span>
                    <InputEditing placeholder={t("enter_email")!}
                        value={data?.detailCustomer?.email}
                    />
                </div>
                <div className="flex flex-row items-center space-x-3">
                    <span className="w-[40px] flex-none font-medium text-right">{t("phone")}:</span>
                    <InputEditing placeholder={t("enter_phone")!}
                        value={data?.detailCustomer?.phone_number}
                    />
                </div>
            </div>
            <button className="px-3"
                onClick={() => setMore(!isMore)}
            >
                <span className="text-blue-400 underline">{!isMore ? t("more_info") : t("hide_info")}</span>
            </button>
            <CollapseExtend isOpen={isMore}>
                <div className="px-5 py-3 space-y-2">
                    <div className="flex flex-row items-center space-x-3">
                        <span className="w-[80px] flex-none font-medium text-right">{t("company")}:</span>
                        <InputEditing placeholder={t('enter_company')!} />
                    </div>
                    <div className="flex flex-row items-center space-x-3">
                        <span className="w-[80px] flex-none font-medium text-right">{t("role")}:</span>
                        <InputEditing placeholder={t('enter_role')!} />
                    </div>
                    <div className="flex flex-row items-center space-x-3">
                        <span className="w-[80px] flex-none font-medium text-right">{t("age")}:</span>
                        <DatePickerAnt
                            placeholder={t('enter_due_date') || ''}
                            format='DD/MM/YYYY'
                            value={moment()}
                            maximumDate={moment()}
                            onChange={() => { }}
                            className="p-0"
                        />
                    </div>
                    <div className="flex flex-row items-center space-x-3">
                        <span className="w-[80px] flex-none font-medium text-right">{t("address")}: </span>
                        <InputEditing placeholder={t('enter_address')!} />
                    </div>
                    <div className="flex flex-row items-center space-x-3">
                        <span className="w-[80px] font-medium text-right">{t("gender")}: </span>
                        <RadioGroup
                            data={[
                                { label: t("male"), value: "male" },
                                { label: t("female"), value: "female" },
                                { label: t("other"), value: "other" },
                            ]}
                        />
                    </div>
                    <div className="flex flex-row items-start space-x-3">
                        <span className="w-[80px] font-medium text-right">{t("language")}: </span>
                        <RadioGroup
                            vertical
                            data={[
                                { label: t("vietnamese"), value: "vietnamese" },
                                { label: t("japanese"), value: "japanese" },
                            ]}
                        />
                    </div>
                    <div className="flex flex-col">
                        <span className=" font-medium">{t("note")}: </span>
                        <textarea className="focus:outline-none border rounded-md px-2" placeholder={t("enter_note")!} />
                    </div>

                </div>
            </CollapseExtend>
        </div>
    );
})
