import { observer } from "mobx-react";
import { Outlet } from "react-router-dom";
export const PublicLayout = observer(() => {
    return (
        <Outlet />
    );
})