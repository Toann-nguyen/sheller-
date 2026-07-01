import { motion } from "framer-motion";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "src/base/base-temp/action-loading";
import { DomainsProvider } from "src/context/domain/manage-domain-context";
import { HeaderDomainContainer } from "../../containers/domain/header-domain";
import { ListDomainContainer } from "../../containers/domain/list-domain";

export const DomainManagerScreen = () => {
    return <DomainsProvider>
        <DomainManagerContainer />
    </DomainsProvider>
}



export const DomainManagerContainer = observer(() => {
    const [t, i18n, ready] = useTranslation("login");

    showLoading();
    setTimeout(function () {
        hideLoading();
    }, 2000);

    return <motion.div
        // variants={fadeIn("up", 0.1)}
        // initial="hidden"
        // viewport={{ once: false, amount: 0.1 }}
        // whileInView={"show"}
        className=" w-full flex flex-col items-center px-4"
    >
        <div className=" w-full max-w-[1200px] ">
            <span className=" text-lxl">{t("manager_domain")}</span>
            <div className="mt-6 rounded bg-white w-full p-6 h-full ">
                <HeaderDomainContainer />
                <ListDomainContainer />
            </div>
        </div>
    </motion.div>

})



