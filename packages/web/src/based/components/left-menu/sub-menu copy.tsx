import classNames from 'classnames';
import { CreateProjectProvider } from 'core-modules';
import { useCoreStores } from 'core-store';
import { observer } from 'mobx-react';
import { startTransition, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router-dom';
import { AddProjectTask } from 'src/modules/task/containers/project/add-project/add-project-task';
import { Colors } from 'web-assets';
import { dataSubMenu } from 'web-common';
import { useStores } from 'web-store';
import { IconBase } from '../common';
export const LeftSubMenu = observer(() => {
    const [subMenu, setSubMenu] = useState<any[]>([]);
    const { uiStore } = useStores()
    const [t, i18n, ready] = useTranslation('route_name')
    const location = useLocation()
    const { sessionStore, cacheStore } = useCoreStores()
    const navigate = useNavigate()
    let addProjectRef = useRef<any>()
    let arrays = location.pathname.substring(1, location.pathname.length).split("/")
    useEffect(() => {
        if (sessionStore.role_info && location) {
            let menuTemp: any = dataSubMenu.filter(x => x.parent === arrays[0]);
            let dataMenu: any = [];
            menuTemp.forEach((item) => {
                if (sessionStore.role_info?.menus?.includes(item.route)) {
                    dataMenu.push(item);
                }
            })
            setSubMenu(dataMenu)
        } else {
            setSubMenu([]);
        }
    }, [sessionStore.role_info, location])
    if (arrays.length > 0 && (arrays[0] === "dashboard" || arrays[0] === "")) {
        return <div className='w-[232px]' />;
    }

  

    const renderProjectTask = () => {
        if (arrays.length > 0 && (arrays[0] === "task" || arrays[0] === "")) {
            return <div className='flex flex-col border-t'>
                <div
                    className={classNames("h-9 p-2 flex w-full items-start text-md space-x-2 justify-between",
                        // { "sub-menu-active": uiStore.showMenu },
                        // { "sub-menu ": !uiStore.showMenu }
                    )}
                >
                    <span className='font-medium'>{t("project")}</span>
                    <button onClick={() => addProjectRef.current?.open()}>
                        <IconBase size={16} icon='add-outline' color={Colors.blue[600]} />
                    </button>
                </div>
                <div className='pl-2'>
                    {cacheStore.listProject.map((item, index) =>
                        <button
                            key={index}
                            disabled
                            onClick={() => navigate("/task/project/" + item.id)}
                            className={classNames("h-9 p-2 flex w-full items-start text-md space-x-2",
                                { "sub-menu-active": uiStore.showMenu },
                                { "sub-menu ": !uiStore.showMenu }
                            )}
                        >
                            <div className="w-4 h-4 rounded  flex-none"
                                style={{ backgroundColor: item?.color }}
                            />
                            <span className='font-medium'>{t("project")} {item.name}</span>
                        </button>
                    )}
                </div>
                <CreateProjectProvider>
                    <AddProjectTask ref={addProjectRef} />
                </CreateProjectProvider>
            </div >
        } else
            return null
    }

    return (
        <div className={classNames("h-full bg-blue-50 z-[99999] flex-none w-[232px] side_bar  flex flex-col"
            , { "open": uiStore.showMenu },
        )}
        >
            <div className='flex flex-row justify-between'>
                <div></div>
                <button className='p-2 py-1'
                    onClick={() => uiStore.pinMenu = !uiStore.pinMenu}
                >
                    <IconBase icon={uiStore.pinMenu ? "pin" : 'pin-outline'} size={"16px"} color={Colors.blue[600]} />
                </button>
            </div>
            <div data-overlayscrollbars-initialize className='flex flex-col '>
                {subMenu.map((item, index) =>
                    <a
                        key={index}
                        href={'/' + arrays[0] + "/" + item.route}
                        onClick={(e) => {
                            e.preventDefault();
                            startTransition(() => {
                                navigate('/' + arrays[0] + "/" + item.route);
                            });
                        }}
                        className={classNames("h-9 p-2 flex w-full items-center text-lmd space-x-2",
                            { "bg-blue-100 text-blue-600 rounded-r-full": arrays[1] === item.route },
                            { "text-gray-900": arrays[1] !== item.route },
                            { "border-b": item.border }
                            // { "sub-menu-active": uiStore.showMenu },
                            // { "sub-menu ": !uiStore.showMenu }
                        )}
                        style={{ textDecoration: 'none', color: arrays[1] === item.route ? Colors.blue[600] : Colors.gray[900] }}
                    >
                        <IconBase
                            icon={item.icon}
                            size={"20px"}
                            color={arrays[1] === item.route ? Colors.blue[600] : Colors.gray[900]}
                        />
                        <span style={{ fontFamily: 'SF Pro Display' }}>{t(item.route)}</span>
                    </a>
                    // <button key={index}
                    //     onClick={() =>
                    //         startTransition(() => {
                    //             navigate('/' + arrays[0] + "/" + item.route)
                    //         })
                    //     }
                    //     className={classNames("h-9 p-2 flex w-full items-start text-md space-x-2",
                    //         { "bg-blue-100 text-blue-600 rounded-r-full": arrays[1] === item.route },
                    //         { "text-gray-900": arrays[1] !== item.route },
                    //         { "border-b": item.border }
                    //         // { "sub-menu-active": uiStore.showMenu },
                    //         // { "sub-menu ": !uiStore.showMenu }
                    //     )}

                    // >
                    //     <IconBase icon={item.icon} size={"20px"}
                    //         color={arrays[1] === item.route ? Colors.blue[600] : Colors.gray[900]}
                    //     />
                    //     <span>{t(item.route)}</span>
                    // </button>
                )}
                {renderProjectTask()}
            </div>

        </div>
    );
})