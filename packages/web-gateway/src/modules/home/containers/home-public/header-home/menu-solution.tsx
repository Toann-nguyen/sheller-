import { Dropdown } from "antd"
import classNames from "classnames"
import { useState } from "react"
import { useTranslation } from "react-i18next"
import { useLocation, useNavigate } from "react-router-dom"
import { IconBase } from "web-components"

export const MenuProductsSolution = () => {
    const { t, } = useTranslation("home-public", { keyPrefix: "header" })
    const [selectTabs, setSelectMenuTabs] = useState(5)
    const [hoveredItemId, setHoveredItemId] = useState<number>(0);
    const location = useLocation()
    const navigate = useNavigate()
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    
    const dataSolution = [
        {
            id: 1,
            icon: "/images/distribution.png",
            title: t("distribution_network"),
            description: t("desc_distribution_network"),
            onclick: () => {
                navigate('/solution/distribution')
            }
        },
        {
            id: 2,
            icon: "/images/medicalcenter.png",
            title: t("health_facilities"),
            description: t("desc_health_facilities"),
            onclick: () => {
                navigate('/solution/health')
            }
        },
        {
            id: 3,
            icon: "/images/school.png",
            title: t("education_overview"),
            description: t("desc_education_overview")
        },
        {
            id: 4,
            icon: "/images/virtual.png",
            title: t("digital_conversion"),
            description: t("desc_digital_conversion"),
            onclick: () => {

            }
        },
        {
            id: 5,
            icon: "/images/virtual.png",
            title: t("business"),
            description: t("desc_business"),

        },
    ]

    const checkRoute = (id) => {
        if (id === 1) {
            navigate('/solution/distribution')
        } else if (id === 2) {
            navigate('/solution/health')
        } else if (id === 3) {
            navigate('/solution/edu')
        } else if (id === 4) {
            navigate('/solution/digital')
        } else if (id === 5) {
            navigate('/solution/business')
        }
        window.scrollTo(0, 0)

    }

    const renderDropdownProduct = () => {
        return <div className="mt-3 w-screen  rounded-sm z-[99] flex flex-col h-[529px] bg-white  drop-shadow-lg   items-center p-10">
            <span className="font-medium text-4xl  pt-5 pb-10">{t("groud_solution")}</span>
            <div className={classNames(" group2 grid grid-cols-5 gap-x-3",
                // { "hidden": selectTabs === 0 || selectTabs === 1 || selectTabs === 2 || selectTabs === 3 || selectTabs === 4 }
            )
            } >
                {dataSolution.map(item => (
                    <button
                        key={Math.random()}
                        onClick={() => {
                            checkRoute(item.id)
                            // checkSelect(item.id)
                            setActiveDropdonw(false)

                        }}
                        className=" group2 py-10 px-3 hover:drop-shadow-xl hover:text-green-400 w-[234px]  h-[300px] bg-[#F2F8F5] flex flex-col items-center "
                        onMouseEnter={() => setHoveredItemId(item.id)}
                        onMouseLeave={() => setHoveredItemId(0)}>
                        <img
                            src={item.icon}
                            className={classNames("w-[72px] h-[72px] object-contain ", {
                                " visible ease-out  transition duration-100 transform group2-hover:scale-110": item.id === hoveredItemId,
                            })}
                        />
                        <span className="pt-6 pb-3 font-medium text-xl whitespace-nowrap">{item.title}</span>
                        <span className="text-gray-500">{item.description}</span>
                    </button>
                ))}
            </div>
        </div>
    }

    return <Dropdown
        className="relative"
        overlay={renderDropdownProduct()}
        placement="bottom"
        trigger={["click"]}
        open={isActiveDropdonw}
        onOpenChange={(value) => setActiveDropdonw(value)}

    >
        <div className={classNames("flex justify-center space-x-1 group text-gray-300 hover:text-white",
            { "text-white": isActiveDropdonw },
            { "text-white": location.pathname === '/solution/distribution' || location.pathname === '/solution/distribution/support' || location.pathname === '/solution/distribution/product' },
            { "text-white": location.pathname === '/solution/health' || location.pathname === '/solution/health/support' || location.pathname === '/solution/health/product' },
            { "text-white": location.pathname === '/solution/edu' || location.pathname === '/solution/edu/support' || location.pathname === '/solution/edu/product' },
            { "text-white": location.pathname === '/solution/digital' || location.pathname === '/solution/digital/support' || location.pathname === '/solution/digital/product' },
            { "text-white": location.pathname === '/solution/business' || location.pathname === '/solution/business/support' || location.pathname === '/solution/business/product' },
        )} >
            <button className=" uppercase ">{t("solution")}</button>
            <IconBase icon="arrowdown" size={20} color="currentColor" />
        </div>
    </Dropdown>
}