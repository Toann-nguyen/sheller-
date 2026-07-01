import { currencyFormat } from "core-common";
import { useWarehosuePrintBillContext } from "core-modules";
import { IOrderDetailV3 } from "core-server";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

interface IProps {
  data?: IOrderDetailV3;
}
export const ProductOfOrderTable = observer(({ data }: IProps) => {
  const [t, i18n, ready] = useTranslation("sale-order-detail");
  const { dataPrint } = useWarehosuePrintBillContext()
  const { cacheStore } = useCoreStores()
  // const infoCompany = cacheStore.infoCompany;

  return (
    <div className="w-full px-8 py-5">
      {/* <div className=" flex flex-row space-x-2">
                <div className="w-[65px] h-[28px]">
                    {infoCompany.image_ids ?
                        <ImageView id={infoCompany.image_ids[0]} className="w-full h-full aspect-[16/9] object-contain flex-none" />
                        :
                        <div className="w-full h-full object-contain flex justify-center items-center flex-none">
                            <img src={"/images/logo.png"} />
                        </div>
                    }
                </div>
                <div className="  flex flex-col text-lmd">
                    <span className=" text-llg pb-1 font-medium">{infoCompany.name}</span>
                    <span className="">{infoCompany.address} {infoCompany.ward} {infoCompany.district} {infoCompany.province}</span>
                    <span>Người bán: SM Nghĩa Trần</span>
                    <span>Điểm bán: 67A Trương Định - 67A Trương Định, Trương Định, Hai Bà Trưng, Hà Nội</span>
                </div>
            </div> */}
      <div className=" font-semibold text-xl  pt-3 pb-4 w-full text-center">
        {t("order")}
      </div>
      <div className=" flex flex-col">
        <span className=" font-medium">{t("info_customer")}</span>
        {dataPrint.is_created_at && <span>{t("customer")}: {data?.buyer_info?.name} - {data?.buyer_info?.phone_number}</span>}
        {dataPrint.is_created_by && <span>{data?.buyer_info?.address}</span>}
      </div>
      <div className=" pt-2 flex flex-col">
        <span className=" font-medium">{t("address_delivery")}</span>
        {dataPrint.is_storekeeper && <span className=" ">{t("customer")}: {data?.shipping_address?.address_infor?.name} - {data?.shipping_address?.address_infor?.phone_number}</span>}
        {dataPrint.is_accountant && <span>{data?.shipping_address?.address_infor?.address}, {data?.shipping_address?.address_infor?.ward}, {data?.shipping_address?.address_infor?.district}, {data?.shipping_address?.address_infor?.province}</span>}
      </div>
      <div className=" pt-3 flex flex-col">
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr>
              <th className=" border border-gray-300 p-1.5">{t("product")}</th>
              <th className=" border border-gray-300">{t("unit")}</th>
              <th className=" border border-gray-300">{t("quantity")}</th>
              <th className=" border border-gray-300">{t("price")}</th>
              <th className=" border border-gray-300">{t("total_price")}</th>
            </tr>
          </thead>
          <tbody>
            {data?.sales_order_items && data?.sales_order_items.map((item, index) => (
              <tr key={index} className="">
                <td className=" border border-gray-300 p-1.5 text-start">{item.name}</td>
                <td className=" border border-gray-300 p-1.5 text-center">  {item!.quantity!.map(unit => <span key={Math.random()}>{unit.counting_unit_name}</span>)}</td>
                <td className=" border border-gray-300 p-1.5 text-center">  {item!.quantity!.map(unit => <span key={Math.random()}>{unit.qty_ordered}</span>)}</td>
                <td className=" border border-gray-300 p-1.5 text-center">  {item!.quantity!.map(qty => <span key={Math.random()}>{currencyFormat(qty.price)}</span>)}</td>
                <td className=" border border-gray-300 p-1.5 text-center"> {item!.quantity!.map(qty =>
                  <span key={Math.random()}>
                    {currencyFormat(Number(qty.price) * Number(qty.qty_ordered))}
                  </span>)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-col w-full p-3 space-y-2">
        <div className="flex flex-row justify-between">
          <div></div>
          <div className="w-96">
            <div className="flex flex-row items-center justify-between">
              <span className="text-gray-700">{t("total_price_product")} ({data?.sales_order_items && data?.sales_order_items!.length} {t("product")})</span>
              <span className="text-gray-700">{currencyFormat(data?.grand_total)} </span>
            </div>
            <div className="flex flex-row items-center justify-between">
              <span className="text-gray-700">{t("vat")}:</span>
              <span className="text-gray-700">{currencyFormat(data?.tax_total)} </span>
            </div>
            <div className="flex flex-row items-center justify-between">
              <span className="text-gray-700">{t("fee_delivery")}:</span>
              <span className="text-gray-700">0 </span>
            </div>
            <div className="flex flex-row items-center justify-between">
              <span className="text-gray-700">{t("discount_product")}:</span>
              <span className="text-gray-700">{currencyFormat(data?.discount_amount || 0)} </span>
            </div>
            <div className="flex flex-row items-center justify-between">
              <span className="text-gray-700">{t("discount_order")}:</span>
              <span className="text-gray-700">{data?.discount_amount && data?.discount_amount > 0 ? `${currencyFormat(data?.discount_amount)}` : 0} </span>
            </div>
            <div className="flex flex-row items-center justify-between font-medium">
              <span>{t("total_amount")}:</span>
              <span>{currencyFormat(Number(data?.value_total!)
              )} </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
})
