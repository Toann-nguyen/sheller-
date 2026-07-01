import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useManagerChatContext } from "src/context/chat/manager-chat-context";
import { InputEditing } from "web-components";
import { LinkConversation } from "../detail-conversation/link-conversation";
import { SuggestContact } from "../detail-conversation/suggest-contact";
import { TagMessage } from "../detail-conversation/tag-message";
interface IProps {
}
export const InfoPeople = observer(({ }: IProps) => {
    const [t] = useTranslation("chat");
    const [isMore, setMore] = useState<boolean>(false);
    const [labelAction, setAction] = useState<string>("add_contact");
    const { data, updateConver } = useManagerChatContext();
    const { cacheStore } = useCoreStores();
    let userConversation = data?.detailConversation?.users.find((item) => item.sns_friend_id === data.detailConversation?.sns_friend_id);

    const onUpdate = () => {
        updateConver(data?.detailConversation);
    }

    let accountChat = cacheStore.accountChat.find(x => x.sns_account_id === data?.detailConversation?.sns_account_id);

    return (
        <div className="flex flex-col overflow-y-auto w-full h-full">
            <div className="px-5 py-3 space-y-2 ">
                <div className="flex flex-row items-center space-x-3">
                    <span className="w-[40px] flex-none font-medium text-right">{t("name")}:</span>
                    <InputEditing placeholder={t("enter_name")!}
                        value={userConversation?.name}
                        onBlur={(value) => {
                            userConversation!.name = value;
                            onUpdate();
                        }}
                    />
                </div>
                <div className="flex flex-row items-center space-x-3">
                    <span className="w-[40px] flex-none font-medium text-right">{t("email")}:</span>
                    <InputEditing placeholder={t("enter_email")!}
                        value={userConversation?.email}
                        onBlur={(value) => {
                            userConversation!.email = value;
                            onUpdate();
                        }}
                    />
                </div>
                <div className="flex flex-row items-center space-x-3">
                    <span className="w-[40px] flex-none font-medium text-right">{t("phone")}:</span>
                    <InputEditing placeholder={t("enter_phone")!}
                        value={userConversation?.phone}
                        onBlur={(value) => {
                            userConversation!.phone = value;
                            onUpdate();
                        }}
                    />
                </div>
                <div className="flex flex-row items-center space-x-3">
                    <span className="w-[40px] flex-none font-medium text-right">{t("fb")}: </span>
                    <InputEditing placeholder={t("enter_fb")!}
                        value={userConversation?.link_profile_fb}
                        onBlur={(value) => {
                            userConversation!.link_profile_fb = value;
                            onUpdate();
                        }}
                    />
                </div>
            </div>

            {/* <button className="px-3"
                onClick={() => setMore(!isMore)}
            >
                <span className="text-blue-400 underline">{!isMore ? t("more_info") : t("hide_info")}</span>
            </button> */}
            {/* <CollapseExtend isOpen={isMore}>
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
            </CollapseExtend> */}
            {accountChat &&
                <div className="px-3 flex flex-row space-x-3 py-2 border-b items-center">
                    <span className=" font-medium">{t("source")}: </span>
                    <div className="flex flex-row rounded-full border border-blue-400 p-1 items-center space-x-1 text-blue-400">
                        <img src={accountChat.avatar} className="w-6 h-6 rounded-full" />
                        <span className="">{accountChat.name}</span>
                    </div>
                </div>
            }


            {!data?.detailConversation?.lead_id && !data?.detailConversation?.customer_id &&
                <>
                    <TagMessage />
                    <SuggestContact />
                    <LinkConversation />
                </>
            }

        </div>
    );
})
