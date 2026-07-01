import { IUser } from "core-model";
import { useApproveRoleContext } from "core-modules";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase, Toast } from "web-components";
import { SelectUserApproveContainer } from "web-container";
enum StatusActive {
    ACTIVE = 0,
    INACTIVE = 1,
    ACTIVEING = 2
}

export const ApproveInQuote = observer(() => {
    const [t, i18n, ready] = useTranslation('general-setting', { keyPrefix: "approve_role" });
    const [clickQuote, setClickQuote] = useState<StatusActive>(StatusActive.INACTIVE);
    const { data, onSubmit } = useApproveRoleContext();
    const onSelectQuote = async (item: IUser) => {
        if (!data.quote.find(quoteItem => quoteItem.id === item.id)) {
            data.quote.push(item);
            let res = await onSubmit();
            if (res.status) {
                Toast(t("add_approve_success"), "success")
            } else {
                Toast(t("add_approve_error"), "error")
            }
        }
    }
    const onDeleteQuote = async (item: IUser) => {
        data.quote = data.quote?.filter(x => x.id != item.id);
        let res = await onSubmit();
        if (res.status) {
            Toast(t("delete_notify_success"), "success")
        } else {
            Toast(t("delete_notify_error"), "error")
        }
    }
    const onActiveNotification = async (item: IUser) => {
        item.is_notificated = !item.is_notificated
        await onSubmit();
    }
    useEffect(() => {
        if (data.quote.length > 0) {
            setClickQuote(StatusActive.ACTIVEING)
        } else {
            setClickQuote(StatusActive.INACTIVE)
        }
    }, [data.quote])

    return (
        <div className=" flex flex-col p-4 rounded-sm border" >
            <span className=" pb-[17px] text-llg font-medium">{t("approve_quote")}</span>
            {clickQuote === StatusActive.ACTIVEING || clickQuote === StatusActive.ACTIVE ?
                <div className=" w-full flex flex-col">

                    <div className=" w-full flex flex-col space-y-2.5">
                        {data.quote.map((item, index) =>
                            <div className="cursor-pointer hover:bg-gray-50 group2 w-[400px] flex flex-row justify-between " key={index}>
                                <div className=" flex space-x-1 ">
                                    <span className=" font-medium">{index + 1}.</span>
                                    <span className=" font-medium">{item.fullname}</span>
                                    <span className=" ">({item.username})</span>
                                </div>
                                <div>
                                    <button onClick={() => onActiveNotification(item)}>
                                        {item.is_notificated ?
                                            <IconBase icon={"notification-outline"} size={"18px"} color={Colors.blue[500]} /> :
                                            <IconBase icon={"notification-outline"} size={"18px"} color={Colors.gray[400]} />
                                        }
                                    </button>
                                    <button
                                        onClick={() => { onDeleteQuote(item) }}
                                        className=" group2-hover:visible group2-hover:text-baseGray-60  group2-focus-within:visible invisible ml-10">
                                        <IconBase icon={"delete-outline"} size={"16px"} color={Colors.gray[400]} />
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    <SelectUserApproveContainer
                        excludeIds={data.quote.map(x => +x.id!)}
                        onSelect={(item) => { onSelectQuote(item) }}
                    />

                </div> : null}
            {clickQuote == StatusActive.INACTIVE ?
                <div className=" w-full py-[86px] flex flex-col items-center">
                    <IconBase icon={"profile-outline"} size={"60px"} color={Colors.gray[300]} />
                    <span className=" pt-3 text-gray-500 ">{t("not_data_quote")}  <button
                        onClick={() => { setClickQuote(StatusActive.ACTIVEING) }}
                        className=" text-blue-400">{t("add_new")}</button></span>
                </div> : null}
        </div>
    )
})
