import { useState } from "react"


const HerosectioneSecond = () => {
    const [figma1, setFigma1] = useState(false)
    const [figma2, setFigma2] = useState(false)
    const [figma3, setFigma3] = useState(false)
    return (
        <div className=" w-full h-auto lg:h-screen flex">
            <div className=" lg:ml-8 lg:w-1/2 w-full h-full flex items-center justify-center">

                <div className="flex flex-col gap-4 px-2">
                    <h4 className="lg:text-5xl text-3xl font-bold ">
                        Premium React templates
                    </h4>
                    <div>
                        <p className=" lg:text-3xl text-xl font-bold text-orange-600">
                            Premium React templates slid change
                        </p>
                    </div>

                    <div>
                        <p className=" lg:w-1/2 w-full">
                            A collection of the best React templates and tools curated and verified by Material UI's creators.
                        </p>
                    </div>
                    <div>
                        <div className=" flex gap-2">
                            <div className=" w-[90%] h-10 border border-gray-500 rounded-xl ">
                                <input className=" w-full h-full rounded-xl pl-2" type="text" placeholder=" Search for templet and more" />
                            </div>
                            <div>
                                <button className=" w-30 h-10 flex items-center justify-center bg-blue-600 text-white text-[14px] rounded-[10px] ">
                                    Browser item
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        <button className="px-2 py-1 rounded-2xl bg-black text-white">
                            React+Admin+Deshbord
                        </button>
                        <button className="px-2 py-1 rounded-2xl bg-black text-white">
                            React+Admin+Deshbord
                        </button>
                        <button className="px-2 py-1 rounded-2xl bg-black text-white">
                            React+Admin+Deshbord
                        </button>
                        <button className="px-2 py-1 rounded-2xl bg-black text-white">
                            React+Admin+Deshbord
                        </button>
                        <button className="px-2 py-1 rounded-2xl bg-black text-white">
                            React+Admin+Deshbord
                        </button>
                        <button className="px-2 py-1 rounded-2xl bg-black text-white">
                            React+Admin+Deshbord
                        </button>
                    </div>

                </div>

            </div>
            <div className="  hidden lg:block lg:flex w-1/2 h-full  justify-center">
                <div className=" relative w-1/2 mt-60">
                    <div
                        onMouseEnter={() => {
                            setFigma1(true)
                        }}

                        onMouseLeave={() => {
                            setFigma1(false)
                        }}
                        className="absolute cursor-pointer rounded-xl border border-blue-300 h-55 overflow-hidden  transition w-96 hover:scale-110 hover:z-10 bord -top-35 -right-10">
                        {figma1 ? <div className=" absolute top-0 left-0 w-full h-full bg-sky-900/40 flex flex-col gap-2 items-center justify-center">
                            <h5 className="text-xl font-bold">
                                Minmal Client and Admin Deshbord
                            </h5>
                            <button className=" cursor-pointer text-white bg-orange-600 px-2 py-1 rounded-[5px] text-[15px] font-medium">
                                Exproler Now
                            </button>

                        </div> : ""}
                        <img className=" w-full " src="https://tse1.mm.bing.net/th/id/OIP.n1Tq626WJLNhXzvQJMrjgAHaE7?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" alt="" />
                    </div>
                    <div
                        onMouseEnter={() => {
                            setFigma2(true)
                        }}

                        onMouseLeave={() => {
                            setFigma2(false)
                        }}
                        className=" z-5 absolute cursor-pointer rounded-xl border h-55 border-blue-300 overflow-hidden  transition hover:scale-110 w-96 hover:z-10 right-15 ">
                        {figma2 ? <div className=" absolute top-0 left-0 w-full h-full bg-sky-900/40 flex flex-col gap-2 items-center justify-center">
                            <h5 className="text-xl font-bold">
                                Minmal Client and Admin Deshbord
                            </h5>
                            <button className=" cursor-pointer text-white bg-orange-600 px-2 py-1 rounded-[5px] text-[15px] font-medium">
                                Exproler Now
                            </button>

                        </div> : ""}
                        <img className=" w-full " src="https://img.freepik.com/premium-vector/ui-ux-infographic-dashboard-ui-design-with-graphs-charts-diagrams-web-interface-template_110554-1128.jpg?w=740" alt="" />
                    </div>
                    <div
                        onMouseEnter={() => {
                            setFigma3(true)
                        }}

                        onMouseLeave={() => {
                            setFigma3(false)
                        }}
                        className=" rounded-xl cursor-pointer border border-blue-300 overflow-hidden h-55  transition absolute hover:scale-110 hover:z-10 w-96 top-40 -right-6">
                        {figma3 ? <div className=" absolute top-0 left-0 w-full h-full bg-sky-900/40 flex flex-col gap-2 items-center justify-center">
                            <h5 className="text-xl font-bold">
                                Minmal Client and Admin Deshbord
                            </h5>
                            <button className=" cursor-pointer text-white bg-orange-600 px-2 py-1 rounded-[5px] text-[15px] font-medium">
                                Exproler Now
                            </button>

                        </div> : ""}
                        <img className=" w-full " src="https://i.pinimg.com/736x/3e/f9/c4/3ef9c49950446f2c5ebcd1e7787071a3.jpg" alt="" />
                    </div>
                </div>
            </div>

        </div>
    )
}

export default HerosectioneSecond
