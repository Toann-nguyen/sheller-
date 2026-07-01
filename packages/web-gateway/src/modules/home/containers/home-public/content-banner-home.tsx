import { Modal } from "antd";
import gsap from "gsap";
import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { TypeAnimation } from "react-type-animation";
import { ButtonRightContainer } from "../../components/button-right";
import { ContentBannerLeft } from "../../components/home-public/content-banner-left";
import { ContentBannerRight } from "../../components/home-public/content-banner-right";
import { ModalAdvise } from "./content-home-public/list-part-content/part5/modal-advise/modal-advise";
export const ContentBannerHome = () => {
    const [reversed, setReversed] = useState(false);
    const [tl, setTl] = useState<any>();
    const { t, } = useTranslation("home-public", { keyPrefix: "header" })
    const [closeModal, setCloseModal] = useState(false)
    useLayoutEffect(() => {
        console.log("App effect");
        const ctx = gsap.context(() => {
            const tl = gsap.timeline();
            setTl(tl);
        });
        return () => ctx.revert();
    }, [])

    const addAnimation = useCallback((animation, index) => {
        tl && tl.add(animation, index * 0.1);
    }, [tl]);

    useLayoutEffect(() => {
        tl && tl.reversed(reversed);
    }, [reversed, tl]);

    useEffect(() => {
        setTimeout(() => {
            setReversed(true)
        }, 1000)
    })

    return <div
        className="relative bg-[#058C52] md:bg-transparent md:pt-[132px] pt-20 app w-full lg:h-[960px] px-4 xl:px-0 flex flex-col items-center">
        <div className="hidden  md:block lg:h-[960px] md:h-[802px] w-full absolute -z-10 top-0">
            <img src="/images/background-home2.png" className="w-full h-full object-cover" />
        </div>
        <div className="max-w-[1200px] max-md:hidden  h-full flex items-start flex-row  w-full ">
            <ContentBannerLeft className="lg:w-[692px] md:w-[330px] w-full max-md:space-y-4 flex flex-col text-white" addAnimation={addAnimation} index={0}>
                <div className=" lg:h-[100px]">
                    <span className=" leading-tight text-accent md:w-[408px] lg:w-full md:text-[40px] lg:text-[44px] font-medium md:pb-5">{t("header1")}</span>
                    <TypeAnimation className="leading-tight text-accent md:w-[408px] lg:w-full md:text-[40px] lg:text-[44px] font-medium md:pb-5 text-orange-200"
                        preRenderFirstString={true}
                        sequence={[
                            2000,
                            "đa điểm chạm",
                            2000,
                            "đa kho tối ưu",
                        ]}
                        speed={{ type: 'keyStrokeDelayInMs', value: 100 }}
                        repeat={Infinity}
                    />
                </div>

                <span className="md:pb-10 lg:pt-8 lg:pb-[60px] text-[20px]">{t("desc")}</span>
                <div className=" flex space-x-5">
                    <button onClick={() => setCloseModal(true)} className="md:px-2 max-md:text-md max-md:px-5 max-md:py-[10px] bg-orange-400 lg:px-[36px] lg:py-3 rounded-sm text-xl hover:bg-orange-300">{t("advise")}</button>
                    {/* <button onClick={() => setCloseModal(true)} className="md:px-2 md:py-2 max-md:text-md max-md:px-5 max-md:py-[10px] border lg:px-[36px] lg:py-3 rounded-sm text-xl hover:bg-green-300">{t("signup_demo")}</button> */}
                </div>
                <div className="md:pt-8 lg:pt-[123px] flex flex-col pt-10 space-y-4">
                    <span className="lg:pb-10 text-xl">{t("customer_trust")}</span>
                    <div className=" w-[330px] lg:w-[383px] grid grid-cols-3 grid-rows-2 lg:gap-x-[32px] lg:gap-y-[30px] md:gap-y-5 md:gap-x-5">
                        <img src="/images/logo/asana.png" className="w-full object-contain" />
                        <img src="/images/logo/loreal.png" className="w-full object-contain" />
                        <img src="/images/logo/viettel.png" className="w-full object-contain" />
                        <img src="/images/logo/fpt.png" className="w-full object-contain" />
                        <img src="/images/logo/vnpt.png" className="w-full object-contain" />
                        <img src="/images/logo/shopee.png" className="w-full object-contain" />
                    </div>
                </div>
            </ContentBannerLeft>
            <ContentBannerRight
                className="absolute xxl:right-[88px] md:right-[61px] right-0 md:block hidden"
                addAnimation={addAnimation} index={1} rotation={360}>
                <img src={'/images/background-home1.png'}
                    className="w-0 h-0 md:w-[324px] object-contain md:h-[354px] lg:h-[506px] lg:w-[464px] xxl:w-[726px] xxl:h-[791px]" />
            </ContentBannerRight>
        </div>
        <ButtonRightContainer />
        <div className="block md:hidden w-full pb-6 gap-4 ">
            <div className="w-full space-y-4 flex flex-col text-white">
                <div className=" h-14">
                    <span className="text-2xl font-medium">{t("header1")}</span>
                    <TypeAnimation className="text-2xl font-medium text-orange-200"
                        preRenderFirstString={true}
                        sequence={[
                            2000,
                            "đa điểm chạm",
                            2000,
                            "đa kho tối ưu",
                        ]}
                        speed={{ type: 'keyStrokeDelayInMs', value: 100 }}
                        repeat={Infinity}
                    />
                </div>

                <span className="text-lmd ">{t("desc")}</span>
                <div className="pt-2 flex space-x-5">
                    <button onClick={(e) => { setCloseModal(true) }} className="max-md:text-md max-md:px-5 max-md:py-[10px] bg-orange-400 lg:px-6 lg:py-3 rounded-sm text-xl hover:bg-orange-300">{t("advise")}</button>
                    <button className="max-md:text-md max-md:px-5 max-md:py-[10px] border lg:px-6 lg:py-3 rounded-sm text-xl hover:bg-green-300">{t("signup_demo")}</button>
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