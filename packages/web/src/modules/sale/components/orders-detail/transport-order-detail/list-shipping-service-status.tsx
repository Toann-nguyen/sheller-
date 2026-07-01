import { Steps } from "antd";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

interface IProps {

}

export const ListShippingServiceStatus = observer(({ }: IProps) => {
  const [t] = useTranslation("order", { keyPrefix: "order_detail" })
  return (
    <div className="p-3 text-lmd text-gray-900">
      <Steps
        progressDot
        current={-1}
        direction="vertical"
        items={[
          {
            title: <div className="mt-1.5  text-lmd text-gray-900 flex items-center gap-6">
              <span>10:15 03/07/2024</span>
              <span>Đang vận chuyển</span>
            </div>
          },
          {
            title: <div className="mt-1.5  text-lmd text-gray-900 flex items-center gap-6">
              <span>11:15 03/07/2024</span>
              <span>DVVC lấy hàng thành công</span>
            </div>
          }
        ]}
      />
    </div>
  )
})
