import classNames from 'classnames';
import { useCoreStores } from 'core-store';
import { observer } from 'mobx-react';
import { startTransition, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router-dom';
import { Colors } from 'web-assets';
import { staticDataMenu } from 'web-common';
import { useStores } from 'web-store';
import { IconBase } from '../common';
import { LeftSubMenu } from './sub-menu';
import { useRoutePreload } from '../../../hooks/useRoutePreload';

export const LeftMenu = observer(() => {
    const [t, i18n, ready] = useTranslation('route_name')
    const { uiStore } = useStores()
    const { sessionStore } = useCoreStores()
    const location = useLocation()
    const [menu, setMenu] = useState<any>([]);
    let arrays = location.pathname.substring(1, location.pathname.length).split("/")
    const navigate = useNavigate()
    const { preloadRoute } = useRoutePreload()
    let timeOutHideMenu;

    useEffect(() => {
        if (!ready) return;
        let arrays = location.pathname.substring(1, location.pathname.length).split("/")
        let str = arrays.map(x => t(x)).join(" - ");
        if (str === "") {
            str = t('dashboard')
        }
        document.title = "INFINITLAB" + " | " + str;
    }, [location, ready]);

    useEffect(() => {
        if (location.pathname === "/dashboard" || location.pathname == "/") {
            uiStore.showMenu = false;
            uiStore.pinMenu = false;
            clearTimeout(timeOutHideMenu);
        } else {
            // if (uiStore.showMenu && !uiStore.pinMenu) {
            //     timeOutHideMenu = setTimeout(() => {
            //         uiStore.showMenu = false;
            //     }, 10000)
            // }
            // if (uiStore.pinMenu) {
            //     clearTimeout(timeOutHideMenu);
            //     uiStore.showMenu = true;
            // }
        }
    }, [uiStore.showMenu, uiStore.pinMenu, location.pathname])


    const onNaviMenu = (item) => {
        startTransition(() => {
            navigate("/" + item.route)
        })
        if (item.route === "advance") {
            uiStore.pinMenu = true;
        } else if (item.route === "dashboard") {
            uiStore.showMenu = false;
            uiStore.pinMenu = false;
        } else {
            uiStore.showMenu = true;
        }
    }

    useEffect(() => {
        let menuTemp: any = [];

        if (sessionStore.role_info) {
            staticDataMenu.filter(x => !x.is_hide).forEach((item) => {
                if (sessionStore.role_info?.menus?.includes(item.route)) {
                    menuTemp.push(item);
                }
            })
            setMenu(menuTemp);
        }
    }, [sessionStore.role_info])

    const onToggleMenu = () => {
        if (location.pathname === "/dashboard" || location.pathname == "/") {
            return;
        }
        uiStore.toggleMenu()
    }

    return (
        <div data-overlayscrollbars-initialize className={
            classNames("bg-blue-50 h-full flex flex-col items-center transition duration-300 ease-in-out", {
                "w-[68px]": !uiStore.showMenu,
                "w-[300px]": uiStore.showMenu,
            })
        }>
            <div className={
                classNames("w-full z-[99999] bg-blue-50 flex flex-row items-center px-3 py-2 sticky top-0 border-b border-blue-100", {
                    "justify-between": uiStore.showMenu,
                    "justify-center": !uiStore.showMenu,
                })
            }>
                <button className='w-[47px] h-[32px] flex justify-center items-center  ' onClick={onToggleMenu}>
                    <IconBase icon='more-outline' size={"24px"} />
                </button>
                {uiStore.showMenu && <button className=''
                    onClick={() => uiStore.pinMenu = !uiStore.pinMenu}
                >
                    <IconBase icon={uiStore.pinMenu ? "pin" : 'pin-outline'} size={"16px"} color={Colors.blue[600]} />
                </button>}
            </div>
            <div className="h-full w-full z-10 flex flex-col">
                <div className='flex flex-col w-full h-full gap-3 py-2'>
                    {menu.map((item, index) =>
                        <button key={index} className="flex flex-row w-full px-3 items-center"
                            onMouseEnter={() => preloadRoute(item.route)}
                            onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                onNaviMenu(item)
                            }
                            }>
                            {arrays[0] === item.route ?
                                <div className='flex flex-col w-full h-full gap-1'>
                                    <div className='flex flex-row items-center gap-2 bg-blue-200 w-full rounded-3xl'>
                                        <div className='w-[47px] h-[32px] rounded-3xl   
                                flex justify-center items-center'>
                                            <IconBase icon={item.icon.replace('-outline', '')} size="24px" color={Colors.blue[600]} />
                                        </div>
                                        {uiStore.showMenu && <span className='text-lmd'>{t(item.route)}</span>}
                                    </div>
                                    <LeftSubMenu />
                                </div>
                                :
                                <div className='flex flex-row items-center gap-2'>
                                    <div className='w-[47px] h-[32px] rounded-3xl  
                            flex justify-center items-center'>
                                        <IconBase icon={item.icon} size="24px" color={Colors.gray[900]} />
                                    </div>
                                    {uiStore.showMenu && <span className='text-lmd'>{t(item.route)}</span>}
                                </div>
                            }

                        </button>
                    )}
                </div>
                {/* <ButtonSquare className="flex flex-col"
                    onClick={() => navigate("/advance")}>
                    {arrays[0] === "advance" ?
                        <div className='w-[47px] h-[32px] rounded-3xl bg-blue-200 
                        flex justify-center items-center'>
                            <IconBase icon={"settings"} size="24px" color={Colors.blue[600]} />
                        </div>
                        :
                        <div className='w-[47px] h-[32px] rounded-3xl  
                        flex justify-center items-center'>
                            <IconBase icon={"settings-outline"} size="24px" color={Colors.gray[900]} />
                        </div>
                    }
                    <span className='text-sm'>{t("advance")}</span>
                </ButtonSquare> */}
            </div>
        </div>
    );
})