import { formatMoney } from "core-common"
import { useTranslation } from "react-i18next"
import { ImageView } from "web-components"

export const AgentList = () => {
  const [t,] = useTranslation("dashboard", { keyPrefix: "dashboard_agent" })
  return (
    <div className="flex flex-col border p-3 rounded">
      <div className="flex w-full h-[52px] justify-between items-center">
        <div className="flex flex-row items-center space-x-2 font-medium ">
          <span className="text-llg">{t("distributor")}</span>
        </div>
      </div>
      <div className="flex flex-row w-full text-gray-700 pr-1">
        <div className="flex flex-row gap-10 w-full   text-lmd py-2.5 border-b border-gray-100">
          <span className="flex-1">{t("supplier")}</span>
          <span className="flex-1">{t("ores_id_code")}</span>
          <span className="flex-1">{t("revenue")}</span>
        </div>
      </div>
      <div className="flex flex-col overflow-y-auto h-[236px] text-gray-700">
        {[1, 2, 3, 4, 5].map((el, index) => (
          <div key={index} className="flex flex-row w-full  text-gray-700 text-lmd py-2.5 gap-10">
            <div className="flex flex-row gap-2 flex-1">
              {false ?
                <ImageView id={1} className="w-9 h-9" />
                :
                <img src={"/images/logo.png"} className="w-[72px] h-10 border object-contain" />
              }
              <div className="flex flex-col gap-1 text-lmd">
                <span className="font-medium">Công ty Hà Nội Computer</span>
                <span>MST:123456789</span>
              </div>
            </div>
            <span className="flex-1">INFINITLAB {index}</span>
            <span className="flex-1">{formatMoney(10000000)}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
