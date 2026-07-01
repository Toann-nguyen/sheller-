import classNames from "classnames";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { CollapseExtend, IconBase } from "web-components";


export const TabPolicyProjectContainer = observer(() => {
  const [t] = useTranslation("real_estate", { keyPrefix: "detail" });
  const [openDetail, setOpenDetail] = useState<number[]>([])
  const renderIcon = (key) => {
    switch (key) {
      case 1:
        return <div className="w-4 h-3 flex items-center justify-center rounded-sm bg-green-100 text-green-500">
          <span className="text-[8px] leading-[8px] font-semibold">C</span>
        </div>
      case 2:
        return <div className="w-4 h-3 flex items-center justify-center rounded-sm bg-red-100 text-red-300">
          <span className="text-[8px] leading-[8px] font-semibold">R</span>
        </div>
      default:
        return undefined
    }
  }

  const handleToggle = (key) => {
    setOpenDetail(prev => {
      const isKey = openDetail.includes(key)
      if (isKey) {
        return openDetail.filter(item => item !== key)
      } else {
        return [...prev, key]
      }
    })
  }

  const isOpenDetail = (key) => {
    if (openDetail?.includes(key)) {
      return true;
    }
    return false
  }

  return (
    <div className="w-full h-full text-lmd text-gray-700">
      {
        [1, 2].map((item, index) => (
          <>
            <div className={classNames("w-full h-[102px] flex flex-col gap-1.5 border-b border-r border-gray-100 text-lmd text-gray-700 hover:shadow-md",
              { "bg-blue-25": isOpenDetail(index) }
            )}>
              <div className="flex justify-between">
                <div className="flex flex-none flex-col gap-1.5 px-3 pt-2.5">
                  <div className="flex gap-4 items-center">
                    <span className="font-medium text-gray-900 flex-none line-clamp-1">#KT002 - Chính sách khai thác dự án (DIM_5134) 43 Thạch Mỹ Lợi</span>
                    {renderIcon(item)}
                  </div>
                  <div className="flex gap-[36px]">
                    <div className="flex gap-1">
                      <IconBase icon="diamond-outline" size={16} color={Colors.gray[500]} />
                      <span>{"Khai thác lần 02"}</span>
                    </div>
                    <div className="flex gap-1">
                      <IconBase icon="detail-3" size={16} color="currentColor" />
                      <span>{t('effect')}:</span>
                      <span>{`01/08/2024 - 31/12/2024`}</span>
                    </div>
                  </div>
                  <div className="flex gap-1 justify-between">
                    <div className="w-1/2 flex items-center gap-1">
                      <IconBase icon="approved-outline" size={16} color="currentColor" />
                      <span>{t('effective_date')}: 28/07/2024</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => handleToggle(index)}
                  className="w-7 h-7 mx-1.5 my-1 flex items-center justify-center text-gray-500 hover:bg-gray-100 hover:text-green-500 rounded-full"
                >
                  <IconBase icon={isOpenDetail(index) ? "arrowdown" : "arrowright"} size={16} color="currentColor" />
                </button>
              </div>
              <div className="flex gap-1 justify-between px-3 pb-2.5">
                <div className="w-1/2 flex items-center gap-1">
                  <IconBase icon="profile-outline" size={16} color="currentColor" />
                  <span>{t('signer')}: Nguyễn Văn Nghĩa</span>
                </div>
                <div className="flex gap-6">
                  <div className="flex flex-none justify-end text-gray-500">
                    {t('change_time')}: 02
                  </div>
                  <div className="flex flex-none justify-end text-gray-500">
                    {t('last_update')}: 10/10/2024
                  </div>
                </div>
              </div>
            </div>
            <CollapseExtend isOpen={isOpenDetail(index)}>
              <div className="">
                {[1, 2].map(item => (
                  <div className="h-[58px] flex flex-col gap-1 px-3 py-2.5 border-b border-gray-100">
                    <div className="flex items-center gap-2.5">
                      <span className="text-gray-900 font-medium">Chính sách lần 2</span>
                      {renderIcon(item)}
                    </div>
                    <span>{t('expected_exploitation')}: 01/08/2024 - 31/12/2024</span>
                  </div>
                ))}
              </div>
            </CollapseExtend>
          </>

        ))
      }
    </div>
  )
})
