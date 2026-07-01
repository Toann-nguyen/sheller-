import classNames from "classnames";
import { observer } from "mobx-react";
import { memo } from "react";
import { Outlet } from "react-router-dom";
import { useStores } from "web-store";
import { Row } from "../common";
import { Stack } from "../common/stack";
import { AdminHeader } from "../header/admin-header";
import { Breadcrumb } from "../header/breadcrumb";
import { LeftMenu } from "../left-menu/default";

const MemoOutlet = memo(() => <Outlet />);

export const DefaultLayout = observer(() => {
    const { uiStore } = useStores();
    let screenW = window.screen.width;
    screenW = screenW - 68;
    if (uiStore.showMenu) {
        screenW = screenW - 300;
    }
    return (
        <div className={classNames("h-[100vh] w-full flex flex-row overscroll-none overflow-hidden")}>
            <LeftMenu />
            <Stack className="flex flex-col w-full overflow-hidden">
                <AdminHeader />
                <Breadcrumb />
                <Row className="w-full h-full flex flex-row flex-grow-limit">
                    <div className={`${!uiStore.showMenu ? 'open' : ''} z-0  flex-grow h-full flex-row flex`}>
                        <MemoOutlet />
                    </div>
                </Row>
            </Stack>
        </div >
    );
})