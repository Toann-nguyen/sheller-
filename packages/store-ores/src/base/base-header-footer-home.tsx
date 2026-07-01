import { ButtonRightContainer } from "src/modules/home/components/button-right";
import { FooterBlackHomeContainer } from "src/modules/home/containers/home-public/content-home-public/footer-home/footer-black";
import { HeaderHome } from "src/modules/home/containers/home-public/header-home/header-home";

interface IProps {
    children: React.ReactNode
}

export function BaseUseHeaderAndFooterHome({ children }: IProps) {


    return (<div className=" w-full h-full flex flex-col items-center p-0">
        <div className={` transition-all duration-1000  ease-in-out  
            bg-[#058C52] z-[99] flex fixed w-full justify-center `
        }>
            <HeaderHome />
        </div>
        <div className=" mt-[53px] flex flex-col  w-full h-full lg:mt-[56px]">
            {children}
            <FooterBlackHomeContainer />
            <ButtonRightContainer />
        </div>
    </div>
    );
}

