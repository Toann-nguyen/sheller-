import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { useEffect } from "react";
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { dataSubMenu } from "web-common";
import { AllTasks } from "./screens/all-tasks";
import { MyTasks } from "./screens/my-tasks";
import { Project } from "./screens/project";

interface IProps {
    // path: string;
}

export const TasksRoute = observer(({ }: IProps) => {
    const navigator = useNavigate();
    const location = useLocation();
    const { sessionStore } = useCoreStores();
    useEffect(() => {
        let arr = location.pathname.split('/');
        if (arr.length === 2) {
            let dataMenuWarehouse = dataSubMenu.filter(x => x.parent === arr[1]);
            let dataMenuPermission = sessionStore.role_info?.menus;
            if (dataMenuPermission && dataMenuPermission?.length > 0) {
                if (dataMenuPermission.find(x => x === "my_tasks")) {
                    navigator('/task/my_tasks')
                } else {
                    let menuNavigate = "";
                    for (let index = 0; index < dataMenuWarehouse.length; index++) {
                        const element = dataMenuWarehouse[index];
                        if (dataMenuPermission?.find(x => x === element.route)) {
                            menuNavigate = element.route;
                            break;
                        }
                    }
                    navigator(`/task/${menuNavigate}`)
                }
            }
        }
    }, [location])
    return (
        <Routes>
            <Route path="/project/:id" element={<Project />} />
            <Route path="/my_tasks" element={<MyTasks />} />
            <Route path="/all_tasks" element={<AllTasks />} />
            {/* <Route path="*" element={<ErrorPage404 />} /> */}
        </Routes>
    );
});