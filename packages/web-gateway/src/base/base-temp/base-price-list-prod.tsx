import { Modal } from "antd"
import { motion } from "framer-motion"
import { useState } from "react"
import { useTranslation } from "react-i18next"
import { PriceListProdModel } from "../../modules/home/components/model/price-list-model"
import { ModalAdvise } from "../../modules/home/containers/home-public/content-home-public/list-part-content/part5/modal-advise/modal-advise"
import { fadeIn } from "./fadeIn"
import { ItemPriceProd } from "./item-price-prod"

interface IProps {
    data: PriceListProdModel[],
    header?: string,
    description?: string
}

export const BasePriceListProduct = ({ data, header, description }: IProps) => {
    const { t, } = useTranslation("tab-product-center", { keyPrefix: "price_list" })

    const [closeModal, setCloseModal] = useState(false);
    const boxVariant = {
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
        hidden: { opacity: 0, y: 50, }
    };

    return <div className=" w-full  flex flex-col items-center">
        <div className=" bg-[#058C52] flex flex-col w-full justify-center items-center text-white py-6 space-y-4 px-4 md:space-y-6 md:py-10 md:px-[70px] lg:py-20 ">

            <motion.span
                className="  text-2xl fomt-medium md:text-[44px]"
                variants={fadeIn("up", 0.1)}
                initial="hidden"
                whileInView={"show"}
                viewport={{ once: false, amount: 0.2 }}
            >
                {t("header")} {header || t("header")}
            </motion.span>
            {description && <motion.span
                className="  text-lmd  md:text-xl"
                variants={fadeIn("up", 0.3)}
                initial="hidden"
                whileInView={"show"}
                viewport={{ once: false, amount: 0.2 }}
            >
                {description}
            </motion.span>
            }
        </div>
        <div className="w-full flex flex-col px-4 md:px-[70px] items-center">
            <div className=" max-w-[1200px] w-full flex flex-col items-center">
                <div className=" place-items-center  pt-5 w-full grid grid-cols-1 gap-y-5 md:gap-y-10 md:pt-[60px] lg:grid-cols-3 lg:gap-x-8">
                    {data.map((item, index) =>
                        <ItemPriceProd key={index} item={item} setCloseModal={setCloseModal} closeModal={closeModal} index={index} />)
                    }
                </div>
                <span className=" my-5   text-gray-500 text-md md:text-2xl md:my-10 lg:my-20">{t("contact_advise")}</span>
            </div>

        </div>

        <Modal
            closable={false}
            open={closeModal}
            footer={null}
            onCancel={() => {
                setCloseModal(false);
            }}
            className='ant-advise'
        >
            <ModalAdvise onCloseModal={(value) => setCloseModal(value)} />
        </Modal>
    </div>

}