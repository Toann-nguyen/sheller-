import { Modal } from "antd"
import { useState } from "react"
import { useTranslation } from "react-i18next"
import { TypeAnimation } from "react-type-animation"
import { BaseScrollAnimation } from "src/base/base-temp/base-scroll-animation"
import { ModalAdvise } from "src/modules/home/containers/home-public/content-home-public/list-part-content/part5/modal-advise/modal-advise"
import { TabProdContainer } from "../../../../base/base-temp/base-tab-prod"
import { ContentTabsProductUltimate } from "../../container/ultimate/content-tab-product-ultimate"

export const TabsProductsUltimateScreen = () => {
    const [t,] = useTranslation("tabs-products", { keyPrefix: "header" });
    const [closeModal, setCloseModal] = useState(false);
    const boxVariant = {
        visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
        hidden: { opacity: 0, x: 50, }
    };

    return <>
        <TabProdContainer route="product/ultimate" title="Ultimate" />
        {/* <BaseContentBannerTab description={t("desc")} header={t("header")} /> */}
        <div className="bg-[rgb(5,140,82)] w-full flex flex-col justify-center items-center">
            <div className="w-full flex flex-col items-center md:px-[70px] px-4 py-7 md:py-10">
                <div className=" max-w-[1200px]  w-full flex flex-row text-white lg:space-x-[84px]">
                    <div className="w-full flex flex-col">
                        <div className=" flex flex-col w-full">
                            <div className=" space-x-2 xl:h-[150px] lg:h-[200px] md:h-[150px] h-[100px]">
                                <span className=" font-medium text-2xl md:text-[42px]  md:leading-[56px]">Giải pháp bán hàng dành cho doanh nghiệp về</span>
                                <TypeAnimation className="font-medium text-2xl md:text-[42px]  md:leading-[56px] text-orange-200"
                                    preRenderFirstString={true}
                                    sequence={[
                                        2000,
                                        'đa điểm chạm',
                                        2000,
                                        'đa kho chuyên sâu ',
                                    ]}
                                    speed={{ type: 'keyStrokeDelayInMs', value: 100 }}
                                    repeat={Infinity}
                                />
                            </div>

                            <span className=" text-lmd pt-4 md:pt-[30px] md:text-xl text-[14px]">{t("desc")}</span>
                        </div>
                        <div className="  pt-8 md:pt-[60px] md:pb-10 space-x-3  md:space-x-6  flex ">
                            <button onClick={() => setCloseModal(!closeModal)} className=" whitespace-nowrap  px-5 py-2.5 rounded-sm  bg-orange-400   hover:bg-orange-300  md:px-9 md:py-[10px] md:text-xl">
                                {t("advise")}
                            </button>
                            <button onClick={() => setCloseModal(true)} className=" whitespace-nowrap  px-5 py-2.5 rounded-sm hover:bg-green-300 border md:px-9 md:py-[10px] md:text-xl ">
                                {t("register_demo")}
                            </button>
                        </div>

                    </div>
                    <BaseScrollAnimation className="hidden lg:block" boxVariantCustom={boxVariant} children={<img src="/images/image27.png" className="object-contain w-full h-full" />} />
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
        <ContentTabsProductUltimate />
    </>
}