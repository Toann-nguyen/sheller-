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


export const ApproveInOrder = observer(() => {
    const [t, i18n, ready] = useTranslation('general-setting', { keyPrefix: "approve_role" });
    const { data, onSubmit } = useApproveRoleContext();
    const [clickOrder, setClickOrder] = useState<StatusActive>(StatusActive.INACTIVE);

    const onSelectOrder = async (item: IUser) => {
        if (!data.order.find(itemOrder => itemOrder.id === item.id)) {
            data.order.push(item);
            let res = await onSubmit();
            if (res.status) {
                Toast(t("add_approve_success"), "success")
            } else {
                Toast(t("add_approve_error"), "error")
            }
        }
    }

    const onDeleteOrder = async (item: IUser) => {
        data.order = data.order?.filter(x => x.id != item.id);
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
        if (data.order.length > 0) {
            setClickOrder(StatusActive.ACTIVEING)
        } else {
            setClickOrder(StatusActive.INACTIVE)
        }
    }, [data.order])

    return (
        <div className=" flex flex-col p-4 rounded-sm border" >
            <span className=" pb-[17px] text-llg font-medium">{t("approve_order")}</span>
            {clickOrder === StatusActive.ACTIVEING || clickOrder === StatusActive.ACTIVE ?
                <div className=" w-full flex flex-col">
                    <div className=" w-full flex flex-col space-y-2.5">
                        {data.order.map((item, index) =>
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
                                        onClick={() => { onDeleteOrder(item) }}
                                        className=" group2-hover:visible group2-hover:text-baseGray-60  group2-focus-within:visible invisible ml-10">
                                        <IconBase icon={"delete-outline"} size={"16px"} color={Colors.gray[400]} />
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                    <SelectUserApproveContainer
                        onSelect={(item) => { onSelectOrder(item) }}
                        excludeIds={data.order.map(x => +x.id!)}
                    />

                </div> : null}

            {clickOrder == StatusActive.INACTIVE ?
                <div className=" w-full py-[86px] flex flex-col items-center">
                    <IconBase icon={"profile-outline"} size={"60px"} color={Colors.gray[300]} />
                    <span className=" pt-3 text-gray-500 ">{t("not_data_order")}  <button
                        onClick={() => { setClickOrder(StatusActive.ACTIVEING) }}
                        className=" text-blue-400">{t("add_new")}</button></span>
                </div> : null}
        </div>
    )
})
