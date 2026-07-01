import { Spin } from "antd";
import classNames from "classnames";
import { NOTIFICATION_STATUS } from "core-model";
import { useNotificationContext } from "core-modules";
import HTMLReactParser from "html-react-parser";
import { observer } from "mobx-react";
import moment from "moment";
import { useEffect } from "react";
import { Colors } from "web-assets";
import { handleNotification } from "web-common";
import { IconBase } from "web-components";
interface IProps {
    onNavigation?: (item) => void;
    setData: (value: any[]) => void;
    isRefresh?: boolean;
}


export const ListNotify = observer(({ onNavigation, setData }: IProps) => {
    const { data, onRefresh, loading } = useNotificationContext()

    useEffect(() => {
        window.eventEmiter.on('resfheshPopupNotification', onRefresh);
        return () => {
            window.eventEmiter.off('resfheshPopupNotification', onRefresh);
        };
    }, [])

    useEffect(() => {
        setData(data)
    }, [data])


    

    return (
        <div className="w-full h-full flex flex-col overflow-y-auto">
            {!loading && data.map((item, index) =>
                <div
                    onClick={() => { handleNotification(item.type, item) }}
                    key={index} className={classNames(`flex flex-row space-x-2 p-4 border border-gray-100 cursor-pointer`,
                        { "": item.status == NOTIFICATION_STATUS.READ },
                        { "bg-blue-50": item.status == NOTIFICATION_STATUS.UNREAD }
                    )}>
                    <div className="bg-blue-600 flex-none h-10 w-10 rounded-full flex items-center justify-center ">
                        <IconBase icon="profile-outline" color={Colors.white} />
                    </div>
                    <div className={classNames(
                        "flex flex-col space-y-2  ",
                    )} key={index}>
                        <div className="text-md">{HTMLReactParser(item.title || "")}</div>
                        <span className="text-xs">{moment(item.created_at).format("hh:mm DD/MM/YYYY")}</span>
                    </div>
                </div>)}
            {loading &&
                <div className="h-full w-full flex flex-col items-center justify-center">
                    <Spin />
                </div>
            }
        </div>
    );
})