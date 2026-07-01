import { Spin } from "antd"
import classNames from "classnames"
import { NOTIFICATION_STATUS } from "core-model"
import { useNotificationContext } from "core-modules"
import HTMLReactParser from "html-react-parser"
import { observer } from "mobx-react"
import moment from "moment"
import { useEffect } from "react"
import { useTranslation } from "react-i18next"
import { handleNotification } from "web-common"
import { CheckBox } from "web-components"
import { NotiNavbar } from "./navbar"

export const ListNotifyContent = observer(() => {
    const { data, onRefresh, loading } = useNotificationContext()
    const [t, i18n, ready] = useTranslation("notification")
    const { dataSelect, setDataSelect } = useNotificationContext();

    const handleChange = (item) => {
        if (dataSelect.find((x) => x === item)) {
            setDataSelect(dataSelect.filter((x) => x.id !== item.id));
        } else setDataSelect([...dataSelect, item]);
    }

    useEffect(() => {
        window.eventEmiter.on('resfheshPopupNotification', onRefresh);
        return () => {
            window.eventEmiter.off('resfheshPopupNotification', onRefresh);
        };
    }, [])

    return (
        <div className="flex flex-col w-full h-full">
            <NotiNavbar />
            <div className="flex flex-col w-full h-full overflow-y-auto">
                {data.map((item, index) => (
                    <div
                        onClick={() => { handleNotification(item.type, item) }}
                        className={classNames(
                            "flex flex-row px-3 py-2  cursor-pointer space-x-2 items-center border-b border-gray-100 ",
                            { "": item.status == NOTIFICATION_STATUS.READ },
                            { "bg-blue-50": item.status == NOTIFICATION_STATUS.UNREAD }
                        )} key={index}>
                        <CheckBox
                            size="xs"
                            onChange={(value, e) => {
                                e.stopPropagation();
                                handleChange(item)
                            }}
                            checked={!!dataSelect.find((x) => x === item)!}
                        />
                        <div className="flex-1 flex justify-between">
                            <div className="w-1/2">{HTMLReactParser(item.title || "")}</div>
                            <span className="w-1/2">{moment(item.created_at).format("hh:mm DD/MM/YYYY")}</span>
                        </div>
                    </div>
                ))}
                {loading &&
                    <div className="h-full w-full flex flex-col items-center justify-center">
                        <Spin />
                    </div>
                }
            </div>
        </div>
    )
})
