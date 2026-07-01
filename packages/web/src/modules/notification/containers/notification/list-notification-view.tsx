import { NOTIFICATION_TYPE } from "core-model";
import { NotificationProvider } from "core-modules";
import { observer } from "mobx-react";
import { ListNotifyContent } from "./list-notify-content";

interface IProps {
    type: NOTIFICATION_TYPE;
}

export const ListNotificationView = observer(({ type }: IProps) => {

    return (
        <NotificationProvider type={type}>
            <ListNotifyContent />
        </NotificationProvider>
    );
})