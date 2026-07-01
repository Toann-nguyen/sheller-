

import classNames from "classnames";
import { observer } from "mobx-react";
import { useState } from "react";
import { Collapse } from 'react-collapse';
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";

export const QuestionDetailProd = observer(() => {
    const { t, } = useTranslation("store",)
    const data = [
        {
            id: 1,
            label: t("question1"),
            description: t("reply1"),
        },
        {
            id: 2,
            label: t("question2"),
            description: t("reply2"),
        },
        {
            id: 3,
            label: t("question3"),
            description: t("reply3"),
        },

    ]

    const [collapseStates, setCollapseStates] = useState(Array(data.length).fill(false));

    const toggleCollapse = (index) => {
        const updatedCollapseStates = [...collapseStates];
        updatedCollapseStates[index] = !updatedCollapseStates[index];
        setCollapseStates(updatedCollapseStates);
    };

    return <div className=" w-full bg-white">
        <div className=" m-5 font-medium text-xl">{t("usualy_question")} </div>
        <div className=" w-full">
            {data.map((item, index) => (
                <ItemQuestion
                    open={collapseStates[index]}
                    setOpen={() => toggleCollapse(index)}
                    label={item.label}
                    description={item.description}
                    key={index}
                />
            ))}
        </div>

    </div>
})

const ItemQuestion = ({ setOpen, open, label, description }) => {

    return <div className=" border-b w-full bg-white ">
        <div onClick={() => setOpen(!open)} className={classNames("flex w-full justify-between p-2 md:p-5  ", { "md:bg-gray-100": open })} >
            <span className={classNames("cursor-pointer max-md:text-md font-medium text-lxl",)} >{label}</span>
            <button  >
                {open ? <IconBase icon="minas-outline" className={" w-[15px] md:w-5"} /> : <IconBase className={" w-[15px] md:w-5"} icon="add-outline" />}
            </button>
        </div>
        <Collapse isOpened={open}>
            <div className={classNames("pt-3 md:pt-3", { "p-0": !open }, { " p-3 md:p-5": open })} >
                {open && <span className="max-md:text-lmd text-gray-500 ">{description}</span>}
            </div>
        </Collapse>
    </div>
}

