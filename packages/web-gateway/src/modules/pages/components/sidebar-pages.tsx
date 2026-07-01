import { Progress } from 'antd'
import classNames from 'classnames'
import { observer } from 'mobx-react'
import React from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { IconBase } from 'web-components'
import { ICheckOrder, useStores } from 'web-gateway-store'
import './sidebar.css'


export const SidebarPagesContent = observer(() => {
  const [t, i18n, ready] = useTranslation("login");
  const navigate = useNavigate();
  const { sessionStore } = useStores();
  const [isActive, setIsActive] = React.useState<number>(1)
  const dataMenu = [
    {
      id: 1,
      title: t("setup"),
    },
    {
      id: 2,
      title: t("purchased_product"),
    },
    // {
    //   id: 3,
    //   title: t("fee_pay"),
    // },
    {
      id: 4,
      title: t("manager_domain"),
    },
  ]

  const onCheckRoute = (id) => {
    if (id === 1) {
      navigate("/pages/setup")
    }
    if (id === 2) {
      navigate("/pages/purchased")
    }
    if (id === 3) {
      navigate("/pages/fee")
    }
    if (id === 4) {
      navigate("/pages/domain")
    }
    scrollTo(0, 0)
  }

  const onCheckDone = () => {
    if (sessionStore.check_order == ICheckOrder.ORDER_SUCCESS) {
      return 33.3333333333
    }
    if (sessionStore.check_order == ICheckOrder.DOMAIN_SUCCESS) {
      return 66.6666666666
    }
    if (sessionStore.check_order == ICheckOrder.DEVICE_SUCCESS) {
      return 100
    }
    return 0

  }

  return <div className=" bg-[#142328]  w-[280px] h-[100vh] z-[99999] flex-none   flex flex-col text-white">
    <div className='w-full flex flex-col p-7'>
      <div className=' w-full flex justify-between text-llg'>
        <span>{t("setup_business")}</span>
        <IconBase icon='arrowright' size={"18px"} color={"currentColor"} />
      </div>

      <Progress className='py-4' percent={onCheckDone()} size="small" showInfo={false} trailColor='#E2E2E2' strokeColor='#058C52' />
      <span> {sessionStore.check_order}/3 {t("done")}</span >
    </div>
    <div className=' w-full  h-[1px] bg-gray-300' />
    <div className='pt-3 w-full flex flex-col'>
      {dataMenu.map(item =>
        <button key={Math.random()}
          onClick={() => { setIsActive(item.id); onCheckRoute(item.id) }}
          className={classNames('w-full text-start px-7 py-[13px] hover:bg-gray-500',
            { " bg-gray-500": isActive === item.id }
          )}>
          {item.title}
        </button>)}
      <button key={Math.random()}
        onClick={() => { window.open("https://docs.ores.vn/") }}
        className={classNames('w-full text-start px-7 py-[13px] hover:bg-gray-500',
        )}>
        {t("using_indication")}
      </button>
    </div>
  </div>
})