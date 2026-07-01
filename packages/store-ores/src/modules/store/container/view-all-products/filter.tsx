
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";

export const FilterProductStore = () => {
    const [t,] = useTranslation("store");
    const data = [
        {
            id: 1,
            label: t("price_high_short"),
            icon: "sort-outline"
        },
        {
            id: 2,
            label: t("price_short_high"),
            icon: "sort-outline"
        },
        {
            id: 3,
            label: t("see_more"),
            icon: "show-outline"
        },

    ]
    return <div className=" w-full flex flex-col items-center px-4 ">
        <div className="w-full max-w-[1200px] flex flex-col ">
            <span className="font-medium text-xl">{t("filter_by")} </span>
            <div className=" pt-2.5 flex flex-wrap w-full gap-3">
                {data.map((item, index) =>
                    <div key={index} className=" space-x-1 flex items-center bg-white border py-1.5 px-4 rounded-sm" >
                        {item.id === 3 ?
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="12" viewBox="0 0 16 12" fill="none">
                                <path d="M15.8983 5.68882C15.7554 5.49329 12.3496 0.901123 7.99992 0.901123C3.65019 0.901123 0.244313 5.49329 0.101531 5.68863C-0.0338438 5.87413 -0.0338438 6.12573 0.101531 6.31123C0.244313 6.50676 3.65019 11.0989 7.99992 11.0989C12.3496 11.0989 15.7554 6.50673 15.8983 6.31138C16.0339 6.12592 16.0339 5.87413 15.8983 5.68882ZM7.99992 10.044C4.79588 10.044 2.02085 6.99607 1.19938 5.99966C2.01979 5.00238 4.78901 1.95606 7.99992 1.95606C11.2038 1.95606 13.9787 5.00344 14.8005 6.00038C13.9801 6.99763 11.2108 10.044 7.99992 10.044Z" fill="#333333" />
                                <path d="M7.99981 2.83521C6.25474 2.83521 4.83496 4.25499 4.83496 6.00006C4.83496 7.74512 6.25474 9.16491 7.99981 9.16491C9.74488 9.16491 11.1647 7.74512 11.1647 6.00006C11.1647 4.25499 9.74488 2.83521 7.99981 2.83521ZM7.99981 8.10993C6.83637 8.10993 5.88993 7.16346 5.88993 6.00006C5.88993 4.83665 6.8364 3.89018 7.99981 3.89018C9.16322 3.89018 10.1097 4.83665 10.1097 6.00006C10.1097 7.16346 9.16325 8.10993 7.99981 8.10993Z" fill="#333333" />
                            </svg>
                            : <IconBase icon={item.icon} size={"14px"} />}
                        <span className=" whitespace-nowrap">{item.label}</span>
                    </div>
                )}
            </div>

        </div>
    </div>
}