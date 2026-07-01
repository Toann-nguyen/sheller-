import { Modal } from "antd"
import { useState } from "react"
import { useTranslation } from "react-i18next"
import { InfoCompany } from "src/modules/home/components/info-company"
import { Colors } from "web-assets"
import { IconBase } from "web-components"
import { ModalAdvise } from "../../../home/containers/home-public/content-home-public/list-part-content/part5/modal-advise/modal-advise"

export const SalientFeaturesPOS = () => {
    const { t, } = useTranslation("tab-product-pos", { keyPrefix: "salient_features" })
    const [closeModal, setCloseModal] = useState(false)

    return <div className="w-full pt-[30px]">
        <div className=" bg-[url('/images/bg-part4-1.png')] md:bg-[url('./images/bg-part4-2.png')] lg:bg-[url('/images/image-part4.png')] md:pb-[60px] max-md:pb-2 bg-cover bg-center w-full h-full text-white flex justify-center lg:pb-20">
            <div className="lg:px-[0px] lg:w-[1200px] md:px-[70px]  max-sm:w-[343px] max-md:px-4 w-full flex flex-col">
                <div className="md:pt-8 md:space-x-0  max-md:pt-5 max-md:pb-5 max-md:space-x-0  w-full lg:pt-20 pb-10 flex  lg:space-x-20 border-b">
                    <div className="max-md:hidden md:hidden lg:block flex flex-col">
                        <img src="/images/image32.png" className="w-[508px] h-[340px] object-cover " />
                        <div className="flex pt-8 w-[508px] space-x-4">
                            <div className="flex w-1/2">
                                <IconBase icon={"star"} size={24} color={Colors.yellow[400]} />
                                <IconBase icon={"star"} size={24} color={Colors.yellow[400]} />
                                <IconBase icon={"star"} size={24} color={Colors.yellow[400]} />
                                <IconBase icon={"star"} size={24} color={Colors.yellow[400]} />
                                <IconBase icon={"star"} size={24} color={Colors.yellow[400]} />
                            </div>
                            <span>{t("comment")}</span>
                        </div>
                    </div>
                    <div className=" flex flex-col justify-start items-start">
                        <span className="max-md:text-xl max-md:py-2 font-medium text-3xl py-8">{t("header")}</span>
                        <div className="max-md:space-y-4 max-md:pt-3 w-full flex flex-col justify-start items-start md:space-y-7 pt-2 ">
                            <div className="max-md:items-start max-md:text-md flex justify-center items-center space-x-2">
                                <div className="max-md:hidden">
                                    <IconBase icon="complete" size={20} color={Colors.white} />
                                </div>
                                <div className="lg:hidden md:hidden">
                                    <IconBase icon="complete" size={16} color={Colors.white} />
                                </div>
                                <span>{t("check1")}</span>
                            </div>
                            <div className="max-md:items-start max-md:text-md flex  justify-center items-center space-x-2">
                                <div className="max-md:hidden">
                                    <IconBase icon="complete" size={20} color={Colors.white} />
                                </div>
                                <div className="lg:hidden md:hidden">
                                    <IconBase icon="complete" size={16} color={Colors.white} />
                                </div>
                                <span>{t("check2")}</span>
                            </div>
                            <div className="max-md:items-start max-md:text-md flex justify-center items-center space-x-2">
                                <div className="max-md:hidden">
                                    <IconBase icon="complete" size={20} color={Colors.white} />
                                </div>
                                <div className="lg:hidden md:hidden">
                                    <IconBase icon="complete" size={16} color={Colors.white} />
                                </div>
                                <span>{t("check3")}</span>
                            </div>
                            <div className="max-md:items-start max-md:text-md flex justify-center items-center space-x-2">
                                <div className="max-md:hidden">
                                    <IconBase icon="complete" size={20} color={Colors.white} />
                                </div>
                                <div className="lg:hidden md:hidden">
                                    <IconBase icon="complete" size={16} color={Colors.white} />
                                </div>
                                <span>{t("check4")}</span>
                            </div>
                            <div className="max-md:items-start max-md:text-md flex justify-center items-center space-x-2">
                                <div className="max-md:hidden">
                                    <IconBase icon="complete" size={20} color={Colors.white} />
                                </div>
                                <div className="lg:hidden md:hidden">
                                    <IconBase icon="complete" size={16} color={Colors.white} />
                                </div>
                                <span>{t("check5")}</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className=" md:pt-10 max-md:py-5 flex flex-row w-full lg:pt-[60px]">
                    <div className="max-md:space-y-1 md:w-2/3 w-1/2 flex flex-col space-y-3 items-start">
                        <span className="md:text-lxl max-md:text-md lg:text-lxl">{t("question")}</span>
                        <span className="max-md:text-xl text-3xl text-start">{InfoCompany.PHONE_NUMBER}</span>
                    </div>
                    <div className="md:w-1/3 max-md:items-start w-1/2 flex justify-center items-center">
                        <button onClick={() => setCloseModal(!closeModal)} className=" md:py-3 md:px-6 max-md:py-2  max-md:px-3 max-md:text-md lg:py-4 lg:px-9 border rounded-sm text-xl ">{t("advise")}</button>
                    </div>
                </div>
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