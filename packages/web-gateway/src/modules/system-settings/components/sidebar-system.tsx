import classNames from 'classnames'
import { observer } from 'mobx-react'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useLocation, useNavigate } from 'react-router-dom'


export const SidebarSystemSettingsContent = observer(() => {
  const [t, i18n, ready] = useTranslation("systems");
  const [isActive, setIsActive] = useState(2);
  const navigate = useNavigate();
  const location = useLocation();

  const dataMenu = [
    { id: 1, title: t("home"), },
    { id: 2, title: t("app"), },
    { id: 3, title: t("camera"), },
    { id: 4, title: t("voip"), },
    { id: 5, title: t("data_label"), },
    { id: 6, title: t("manager_gfid"), },
    { id: 7, title: t("warning"), },
    { id: 8, title: t("setting"), },
    { id: 9, title: t("manager_use"), },
    { id: 10, title: t("status_system"), },
    { id: 11, title: t("api"), },
]

  const onCheckRoute = (id) => {
    // if (id === 1) {
    //   navigate("/system/app")
    // }
    if (id === 2) {
      navigate("/system/app")
    }
    if (id === 3) {
      navigate("/system/camera")
    }
    if (id === 4) {
      navigate("/system/microphone")
    }

  }
  const checkLocation = () => {
    // if (location.pathname == "/pages/setup") {
    //   setIsActive(1)
    // }
    // if (location.pathname == "/pages/purchased") {
    //   setIsActive(2)
    // }
    // if (location.pathname == "/pages/fee") {
    //   setIsActive(3)
    // }
    // if (location.pathname == "/pages/domain") {
    //   setIsActive(4)

    //}
  }

  useEffect(() => {
    checkLocation()
  }, [isActive])

  return <div className=" bg-[#142328]  w-[280px] h-[100vh] z-[99999] flex-none   flex flex-col text-white">
    <div className='pt-3 w-full flex flex-col'>
      {
        dataMenu.map(item =>
          <button key={Math.random()}
            onClick={() => { setIsActive(item.id); onCheckRoute(item.id) }}
            className={classNames('w-full text-start px-7 py-[13px] hover:bg-gray-500', { " bg-gray-500": isActive === item.id })}>
            {item.title}
          </button>)
      }
    </div>
  </div>
})