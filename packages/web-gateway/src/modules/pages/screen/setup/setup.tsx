import { Progress } from "antd";
import { motion } from "framer-motion";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ImageView } from "src/base/base-temp/ImageView";
import { hideLoading, showLoading } from "src/base/base-temp/action-loading";
import { fadeIn } from "src/base/base-temp/fadeIn";
import { ListSetupContextProvider } from "src/context/pages-setup/list-setup-context";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ICheckOrder, useStores } from "web-gateway-store";
import { ConnectDomainSetup } from "../../containers/setup/connect-domain";
import { DeviseSupportSetup } from "../../containers/setup/devise-support";
import { ProductSuitableBusiness } from "../../containers/setup/product-suitable-business";


export const SetupScreen = () => {
    return <ListSetupContextProvider>
        <ListSetupScreen />
    </ListSetupContextProvider>

}

const ListSetupScreen = observer(() => {
    const [t,] = useTranslation("login");
    const { sessionStore } = useStores();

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
    showLoading();
    setTimeout(function () {
        hideLoading();
    }, 2000);
    // useEffect(() => {
    //     showLoading();
    //     if (data.id) hideLoading();
    // }, [data.id])


    return <div className=" w-full flex justify-center px-4 ">
        <div className=" w-full max-w-[1200px] ">
            <span className="text-3xl font-medium">{t("hi")}, {sessionStore.users?.name}</span>
            <div className="mt-8 bg-white py-5  flex flex-row justify-between items-center px-3 md:px-6">
                <div className=" flex md:space-x-8 flex-row items-center">
                    <div className="space-x-2 flex ">
                        <span className=" text-lxs md:text-md"> {sessionStore.profile?.company.name}</span>
                    </div>
                    <div className=" max-md:hidden w-[1px] h-5 bg-gray-300" />
                    <div className=" max-md:ml-5 flex flex-row gap-x-2">
                        <span className="max-md:hidden"> {t("product")}: </span>
                        {sessionStore.order_success ?
                            <div className=" flex flex-row gap-x-2">
                                {sessionStore.order_success.products[0].package && sessionStore.order_success.products[0].package.image_ids && sessionStore.order_success.products[0].package.image_ids.length > 0 &&
                                    <ImageView id={sessionStore.order_success.products[0].package.image_ids[0]} className='object-contain w-[20px] h-[20px]' />}
                                <span className=""> {sessionStore.order_success.products[0].package && sessionStore.order_success.products[0].package.name && sessionStore.order_success.products[0].package.name}</span>
                            </div>
                            : <span> {t("unuser")}</span>}
                    </div>
                    <div className=" max-md:hidden w-[1px] h-5 bg-gray-300" />
                    <span className="max-md:hidden"> {t("Domain")}: {sessionStore.domain_name ? sessionStore.domain_name : <span> {t("unuser")}</span>} </span>

                    {sessionStore.check_order === ICheckOrder.DEVICE_SUCCESS &&
                        <>
                            <div className=" max-md:hidden w-[1px] h-5 bg-gray-300" />
                            <span className="max-md:hidden"> {t("confirm")} {t("devise_support")} </span>
                        </>}
                </div>
                <div className={"max-md:hidden"}> <IconBase icon="settings-outline" size={"20px"} color={Colors.gray[500]} /> </div>
            </div>
            <div className=" mt-5 w-full flex flex-col bg-white p-3 md:p-6">
                <div className="w-full flex justify-between">
                    <span className="  font-medium text-md md:text-lxl"> {t("system_setting")}</span>
                    <div className=" flex space-x-2 w-1/2 justify-end items-center ">
                        <span className=" whitespace-nowrap text-lxs md:text-md">
                            {sessionStore.check_order}
                            {"/3"} {t("done")}</span>
                        <Progress className=' w-[60px] md:w-[180px]'
                            percent={onCheckDone()}
                            size="small"
                            showInfo={false}
                            trailColor='#E2E2E2'
                            strokeColor='#058C52' />
                    </div>
                </div>
                <div className="   w-full flex flex-col space-y-4 mt-5 md:mt-8">
                    <motion.div
                        className=" w-full"
                        variants={fadeIn("up", 0.1)}
                        initial="hidden"
                        whileInView={"show"}
                        viewport={{ once: false, amount: 0.2 }}
                    >
                        <ProductSuitableBusiness />
                    </motion.div>
                    <motion.div className=" w-full"
                        variants={fadeIn("up", 0.2)}
                        initial="hidden"
                        whileInView={"show"}
                        viewport={{ once: false, amount: 0.2 }}
                    >
                        <ConnectDomainSetup />
                    </motion.div>
                    <motion.div className=" w-full"
                        variants={fadeIn("up", 0.3)}
                        initial="hidden"
                        whileInView={"show"}
                        viewport={{ once: false, amount: 0.2 }}
                    >
                        <DeviseSupportSetup />
                    </motion.div>
                </div>
            </div>

        </div>
    </div>
})