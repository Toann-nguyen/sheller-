import { formatMoney } from "core-common"
import { useTranslation } from "react-i18next"
import { ImageView } from "web-components"

export const BestSellerProduct = () => {
  const [t,] = useTranslation("dashboard", { keyPrefix: "dashboard_agent" })
  return (
    <div className="flex flex-col border p-3 rounded">
      <div className="flex w-full h-[52px] justify-between items-center">
        <div className="flex flex-row items-center space-x-2 font-medium ">
          <span className="text-llg">{t("best_selling_product")}</span>
        </div>
      </div>
      <div className="flex flex-row w-full text-gray-700 ">
        <div className="flex flex-row gap-10 w-full text-lmd py-2.5 pr-4 border-b border-gray-100">
          <span className="flex-[3]">{t("product")}</span>
          <span className="flex-1">{t("sales_quantity")}</span>
          <span className="flex-1">{t("revenue")}</span>
        </div>
      </div>
      <div className="flex flex-col overflow-y-auto h-[236px] text-gray-700 pr-3">
        {[1, 2, 3, 4, 5].map((el, index) => (
          <div key={index} className="flex flex-row w-full  text-gray-700 text-lmd py-2.5 gap-10">
            <div className="flex flex-row gap-2 flex-[3]">
              {false ?
                <ImageView id={1} className="w-9 h-9" />
                :
                <img src={"/images/logo.png"} className="w-[60px] h-[60px] border object-contain" />
              }
              <div className="flex flex-col gap-1 text-lmd item justify-center">
                <span className="font-medium">Quần Đùi Nam Nữ Thun Cotton AmericanStyle Đập Tan Nóng Bức Mặc Nhà, Mặc Làm Quần Ngủ Có Bigsize</span>
                <span>SKU: 123456784514</span>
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

