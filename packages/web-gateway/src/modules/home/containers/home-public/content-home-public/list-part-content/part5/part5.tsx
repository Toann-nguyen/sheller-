import { Modal } from 'antd';
import classNames from 'classnames';
import { motion } from 'framer-motion';
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { fadeIn } from 'src/base/base-temp/fadeIn';
import { FormAdviseInStep1 } from './form-advise-in-step1';
import { ModalAdvise } from './modal-advise/modal-advise';

export const Part5Container = () => {
    const { t, } = useTranslation("home-public", { keyPrefix: "part5" });
    const [closeModal, setCloseModal] = useState(false)
    const [current, setCurrent] = useState(0);
    const data = [
        {
            id: 0,
            title: t("label1"),
            description: t("desc1"),
            icon: "/images/searchinformation-outline.png",
            step: 1
        },
        {
            id: 1,
            title: t("label2"),
            description: t("desc2"),
            icon: "/images/advise-outline.png",
            step: 2
        },
        {
            id: 2,
            title: t("label3"),
            description: t("desc3"),
            icon: "/images/contract-outline.png",
            step: 3
        },
        {
            id: 3,
            title: t("label4"),
            description: t("desc4"),
            icon: "/images/cloudcomputing-outline.png",
            step: 4
        },
        {
            id: 4,
            title: t("label5"),
            description: t("desc5"),
            icon: "/images/takecare-outline.png",
            step: 5
        }
    ]
    const boxVariant = {
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
        hidden: { opacity: 0, y: 50, }
    };
    return <div className="py-10 lg:py-20 w-full flex flex-col justify-center items-center">
        <div className="xl:px-0 px-4 max-w-[1200px] w-full flex flex-col justify-center items-center">
            <span className="text-xl font-medium lg:text-3xl">{t("header")}</span>
            <span className="md:hidden text-md text-gray-500">{t("desc")}</span>
            <div className={classNames('w-[80%] pt-[30px] md:pt-[60px] pb-5 flex justify-start items-start transition transform duration-[1500ms]',
                { " translate-x-[-2%]  ": current === 0 },
                { " translate-x-[22%]  ": current === 1 },
                { " translate-x-[46.5%]  ": current === 2 },
                { " translate-x-[71.5%]  ": current === 3 },
                { " translate-x-[94%]  ": current === 4 },
            )} >
                <div className=''>
                    {current === 0 && <img src="/images/menwalking.png" className="lg:h-[76px] md:h-[69px] h-[42px]" />}
                    {current === 1 && <img src="/images/menbikecyclewalking.png" className="lg:h-[76px]  md:h-[69px] h-[42px] " />}
                    {current === 2 && <img src="/images/menbikecyclewalking.png" className="lg:h-[76px]  md:h-[69px] h-[42px] " />}
                    {current === 3 && <img src="/images/menbikecyclewalking.png" className="lg:h-[76px]  md:h-[69px] h-[42px] " />}
                    {current === 4 && <img src="/images/menbikecyclewalking2.png" className="lg:h-[76px]  md:h-[69px] h-[42px] " />}
                </div>
            </div>
            <div className='relative w-[80%] flex flex-col items-center'>
                <div className='w-full flex flex-row justify-between'>
                    {data.map((item, index) => (
                        <button key={index} onClick={() => { setCurrent(item.id) }}
                            className={classNames(" z-10 hover:text-white  hover:bg-green-500 w-7 h-7  md:w-9 md:h-9 rounded-full  flex justify-center items-center text-md md:text-lg",
                                { "bg-green-400 text-white": current === item.id },
                                { "bg-white border text-black": current !== item.id },
                                { " border border-green-400 ": item.id < current },
                            )} >
                            {item.step}
                        </button>
                    ))}
                </div>
                <div className='w-full bg-gray-200 absolute bottom-[50%]'>
                    <div
                        className={classNames(
                            'flex  transition transform ',
                            'bg-green-400',
                            {
                                'w-[0%]': current === 0,
                                'w-[25%]': current === 1,
                                'w-[50%]': current === 2,
                                'w-[75%]': current === 3,
                                'w-[100%]': current === 4,
                            },
                            'duration-[1500ms]'
                        )}
                    >
                        <div className=' md:h-1 h-[2px]' />
                    </div>
                </div>
            </div>
            <div className='pt-3 w-full px-4 grid grid-cols-5'>
                {data.map((item, index) => (
                    <button key={index} className=' flex justify-center hover:text-green-500' onClick={() => { setCurrent(item.id) }} >
                        <span className='font-medium md:text-md text-lxs'> {item.title} </span>
                    </button>
                ))}
            </div>
            {current === 0 && (
                <div className={classNames('xl:p-6 md:mt-[40px] lg:mt-[70px] relative p-4 mt-7 w-full flex flex-col border  md:border-[3px] border-green-100 rounded-md', { " opacity-100": current === 0 })} >
                    <img src="/images/contract-outline-s1.png" className=" absolute top-0 right-0" />
                    <div className='flex flex-col w-full font-medium text-md md:text-xl lg:text-3xl space-y-2'>
                        <span>{t("desc1")}</span>
                        <span>{t("desc1_2")}</span>
                        <span>{t("desc1_3")}</span>
                    </div>
                    <FormAdviseInStep1 />
                </div>
            )}


            {current === 1 && (
                <motion.div
                    className='xl:p-6 md:mt-[40px] lg:mt-[70px] relative p-4 mt-7 w-full flex flex-col  border  md:border-[3px] border-green-100 rounded-md'
                    variants={fadeIn("up", 0.1)}
                    initial="hidden"
                    whileInView={"show"}
                    viewport={{ once: false, amount: 0.2 }}
                >
                    <span className=' w-full flex flex-col lg:w-2/3 md:text-xl text-md lg:text-3xl font-medium space-y-2'>{t("label2_1")}</span>
                    <ul className=' w-full lg:w-2/3 pt-3 md:pt-6 md:text-llg lg:text-xl text-md list-disc text-gray-500 pl-7'>
                        <li>{t("desc2_1")}</li>
                        <li>{t("desc2_2")}</li>
                        <li>{t("desc2_3")}</li>
                    </ul>
                    <div className=" md:pt-10 md:pb-14 lg:pb-[89px] lg:pt-[60px] py-5">
                        <button onClick={() => setCloseModal(!closeModal)} className="py-[10px] lg:py-[14px] md:w-1/3 w-full bg-orange-400 text-white md:text-xl  rounded-sm  hover:bg-orange-300 duration-100">{t("advise_now")}</button>
                    </div>
                    <img src="/images/paperairplane-outline.png" className=' absolute right-[4%] top-[30%]' />
                </motion.div>

            )}
            {current === 2 && (
                <motion.div
                    className='xl:p-6 md:mt-[40px] lg:mt-[70px] relative p-4 mt-7 w-full flex flex-col  border  md:border-[3px] border-green-100 rounded-md'
                    variants={fadeIn("up", 0.1)}
                    initial="hidden"
                    whileInView={"show"}
                    viewport={{ once: false, amount: 0.2 }}
                >
                    <span className=' flex flex-col w-full lg:w-2/3 md:text-xl lg:text-3xl font-medium space-y-2'>{t("desc3")}</span>
                    <ul className=' w-full lg:w-2/3 pt-3 md:pt-6 md:text-llg lg:text-xl list-disc text-gray-500 pl-7'>
                        <li>{t("desc3_1")}</li>
                    </ul>
                    <div className=" md:pt-10 md:pb-14 lg:pb-[89px] lg:pt-[60px] py-5 z-10">
                        <button onClick={() => setCloseModal(!closeModal)} className="py-[10px] lg:py-[14px] md:w-1/3 w-full bg-orange-400 text-white md:text-xl  rounded-sm  hover:bg-orange-300 duration-100">{t("advise_now")}</button>
                    </div>
                    <img src="/images/paperairplane-outline.png" className='w-[200px]  md:w-[250px] lg:w-[300px] absolute right-[4%] top-[30%]' />

                </motion.div>

            )}
            {current === 3 && (
                <motion.div
                    className='xl:p-6 md:mt-[40px] lg:mt-[70px] relative p-4 mt-7 w-full flex flex-col  border  md:border-[3px] border-green-100 rounded-md'
                    variants={fadeIn("up", 0.1)}
                    initial="hidden"
                    whileInView={"show"}
                    viewport={{ once: false, amount: 0.2 }}
                >
                    <span className=' flex flex-col w-full lg:w-2/3 md:text-xl lg:text-3xl font-medium space-y-2'>{t("desc4")}</span>
                    <ul className=' w-full lg:w-2/3 pt-3 md:pt-6 md:text-llg lg:text-xl text-md  list-disc text-gray-500 pl-7'>
                        <li>{t("desc4_1")}</li>
                        <li>{t("desc4_2")}</li>
                    </ul>
                    <span className='w-full md:w-2/3 pt-3 md:pt-6 md:text-llg lg:text-xl text-md list-disc text-gray-500'>
                        {t("desc4_3")}
                    </span>
                    <div className="md:pt-10 md:pb-14  lg:pb-[139px] lg:pt-[76px] py-5 z-10">
                        <button onClick={() => setCloseModal(!closeModal)} className=" py-[10px] lg:py-[14px]  w-full md:w-1/3 bg-orange-400 text-white lg:text-xl  rounded-sm  hover:bg-orange-300 duration-100">{t("advise_now")}</button>
                    </div>
                    <img src="/images/paperairplane-outline.png" className=' w-[200px]  md:w-[250px] lg:w-[300px] absolute right-[4%] top-[40%]' />
                </motion.div>

            )}
            {current === 4 &&
                (<motion.div
                    className='xl:p-6 md:mt-[40px] lg:mt-[70px] relative p-4 mt-7 w-full flex flex-col border  md:border-[3px] border-green-100 rounded-md'
                    variants={fadeIn("up", 0.1)}
                    initial="hidden"
                    whileInView={"show"}
                    viewport={{ once: false, amount: 0.2 }}
                >
                    <span className=' flex flex-col w-full lg:w-2/3 md:text-xl lg:text-3xl font-medium space-y-2'>{t("desc5")}</span>
                    <ul className='w-full lg:w-2/3 pt-3 md:pt-6 md:text-llg lg:text-xl text-md list-disc text-gray-500 pl-7'>
                        <li>{t("desc5_1")}</li>
                        <li>{t("desc5_2")}</li>
                        <li>{t("desc5_3")}</li>
                        <li>{t("desc5_4")}</li>
                    </ul>
                    <span className='w-full lg:w-2/3 pt-6 md:text-llg lg:text-xl text-md list-disc text-gray-500'>  {t("desc5_5")} </span>
                    <span className='w-full lg:w-2/3  md:text-llg lg:text-xl text-md list-disc text-gray-500'>  {t("desc5_6")} </span>
                    <div className=" md:pt-10 md:pb-14 lg:pb-[91px] lg:pt-[60px] py-5 z-10">
                        <button onClick={() => setCloseModal(!closeModal)} className="py-[10px] lg:py-[14px] w-full md:w-1/3 bg-orange-400 text-white lg:text-xl  rounded-sm  hover:bg-orange-300 duration-100">{t("advise_now")}</button>
                    </div>
                    <img src="/images/paperairplane-outline.png" className='w-[200px]  md:w-[250px] lg:w-[300px] absolute right-[4%] top-[40%]' />
                </motion.div>
                )}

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