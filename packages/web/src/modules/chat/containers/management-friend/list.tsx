import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { HeaderNameContact } from './header-name-contact';

export const ListManagementFriendContainer = observer(() => {
    const [t, i18n, ready] = useTranslation('friend-queue');
    const data = {
        rowData: [
            {
                date: "2021-09-01",
                level: [
                    {
                        contact_count: [
                            {
                                count: 1
                            },
                            {
                                count: 2
                            },
                            {
                                count: 3
                            },
                            {
                                count: 4
                            },
                            {
                                count: 5
                            }
                        ]
                    }
                ],
                phones: [
                    {
                        phone: "0123456789"
                    }

                ],

            },
            {
                date: "2021-09-02",
                level: [
                    {
                        contact_count: [
                            {
                                count: 1
                            },
                            {
                                count: 2
                            },
                            {
                                count: 3
                            },
                            {
                                count: 4
                            },
                            {
                                count: 5
                            }
                        ]
                    }
                ],
                phones: [
                    {
                        phone: "0123456789"
                    },
                    {
                        phone: "0123456789"
                    },
                    {
                        phone: "0123456789"
                    },

                ]
            },
            {
                date: "2021-09-03",
                level: [
                    {
                        contact_count: [
                            {
                                count: 1
                            },
                            {
                                count: 2
                            },
                            {
                                count: 3
                            },
                            {
                                count: 4
                            },
                            {
                                count: 5
                            }
                        ]
                    }
                ],
                phones: [
                    {
                        phone: "0123456789"
                    },
                    {
                        phone: "0123456789"
                    },
                    {
                        phone: "0123456789"
                    },

                ]
            },
            {
                date: "2021-09-01",
                level: [
                    {
                        contact_count: [
                            {
                                count: 1
                            },
                            {
                                count: 2
                            },
                            {
                                count: 3
                            },
                            {
                                count: 4
                            },
                            {
                                count: 5
                            }
                        ]
                    }
                ],
                phones: [
                    {
                        phone: "0123456789"
                    },
                    {
                        phone: "0123456789"
                    },

                ]
            },
            {
                date: "2021-09-02",
                level: [
                    {
                        contact_count: [
                            {
                                count: 1
                            },
                            {
                                count: 2
                            },
                            {
                                count: 3
                            },
                            {
                                count: 4
                            },
                            {
                                count: 5
                            }
                        ]
                    }
                ],
                phones: [
                    {
                        phone: "0123456789"
                    },
                    {
                        phone: "0123456789"
                    },
                    {
                        phone: "0123456789"
                    },

                ]
            },
            {
                date: "2021-09-03",
                level: [
                    {
                        contact_count: [
                            {
                                count: 1
                            },
                            {
                                count: 2
                            },
                            {
                                count: 3
                            },
                            {
                                count: 4
                            },
                            {
                                count: 5
                            }
                        ]
                    }
                ],
                phones: [
                    {
                        phone: "0123456789"
                    },
                    {
                        phone: "0123456789"
                    },
                    {
                        phone: "0123456789"
                    },

                ]
            },
            {
                date: "2021-09-01",
                level: [
                    {
                        contact_count: [
                            {
                                count: 1
                            },
                            {
                                count: 2
                            },
                            {
                                count: 3
                            },
                            {
                                count: 4
                            },
                            {
                                count: 5
                            }
                        ]
                    }
                ],
                phones: [
                    {
                        phone: "0123456789"
                    },
                    {
                        phone: "0123456789"
                    },
                    {
                        phone: "0123456789"
                    },

                ]
            },
            {
                date: "2021-09-02",
                level: [
                    {
                        contact_count: [
                            {
                                count: 1
                            },
                            {
                                count: 2
                            },
                            {
                                count: 3
                            },
                            {
                                count: 4
                            },
                            {
                                count: 5
                            }
                        ]
                    }
                ],
                phones: [
                    {
                        phone: "0123456789"
                    },
                    {
                        phone: "0123456789"
                    },
                    {
                        phone: "0123456789"
                    },

                ]
            },
            {
                date: "2021-09-03",
                level: [
                    {
                        contact_count: [
                            {
                                count: 1
                            },
                            {
                                count: 2
                            },
                            {
                                count: 3
                            },
                            {
                                count: 4
                            },
                            {
                                count: 5
                            }
                        ]
                    }
                ],
                phones: [
                    {
                        phone: "0123456789"
                    },

                ]
            },
        ]

    }

    return (
        <div className='  relative flex flex-col h-full overflow-y-auto' style={{ minHeight: 0 }}>
            <div className='z-10 sticky top-0 flex flex-row w-full  border-b  bg-gray-25 sti'>
                <div className=" font-medium min-w-[377px] sticky left-0 z-10 bg-white h-[40px] items-center flex ">
                    <span className=' w-[215px] border-r h-full flex items-center px-3'> {t("customer")}</span>
                    <span className=' border-r w-[162px] text-center flex items-center justify-center h-full'>{t("SĐT")}</span>
                </div>
                <HeaderNameContact />
            </div>
            <div className=' h-full w-full mb-[200px]'>
                {data.rowData.map((item, index) => (
                    <div key={index} className=' flex flex-row w-full '>
                        <div key={index} className='    flex flex-row w-full min-w-[377px]'>
                            <div className="z-0 sticky left-0 min-w-[215px]  bg-white border-b border-r border-gray-100 flex">
                                <div className="w-4/5 flex justify-center items-center">{item.date}</div>
                            </div>
                            <div className='z-0 sticky left-[215px] min-w-[162px]  bg-white border-b border-gray-100  w-[162px] text-center flex  justify-center border-r  h-full'>
                                <div className='  flex flex-col w-full '>
                                    {item.phones.map((p, index) => (
                                        <div className='p-3 border-b  w-full '>
                                            {p.phone}
                                        </div>
                                    ))}
                                </div>

                            </div>
                        </div>
                        {/* <div className=' min-w-[300px]  bg-white border-b border-gray-100  text-center flex  justify-center border-r  h-full'>

                        </div> */}
                    </div>

                ))}
            </div>

        </div>
    )
})
