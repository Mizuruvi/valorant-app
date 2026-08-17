'use client'

const IngameOverlay = () => {
    return (
        <div className="">

            <div className=" absolute z-0 pointer-events-none w-[1920px]h - [1080px]]top - 0 left - 0">
                < img src="/ingame.webp" alt="ingame-map" width={1920} height={1080} />
            </div >


            < div className=" absolute top-[435px] left-[15px]" >

                {/* Player Component */}
                <div className="border-1 border-red-500 h-[70px] w-[245px]">
                    {/* top Section Hero Image And Health */}
                    <div className="flex w-full h-[28px] border-1 border-white overflow-hidden ">
                        {/* Hero Image */}
                        <div className="w-[50px] h-[28px] overflow-hidden " >
                            <img src="https://wiki.playvalorant.com/en-us/images/thumb/Omen_icon.png/75px-Omen_icon.png?b0738" alt="jett" width={50} height={50} className="w-full h-[32px] object-cover object-center relative -top-1.5" />
                        </div>
                        {/* Player Name */}
                        <div className="border-1 border-red-500 text-white  text-lg tracking-wide px-2 flex items-center h-full">
                            Patman
                        </div>
                    </div>
                </div>

            </div >
        </div >
    );
};

export default IngameOverlay;
