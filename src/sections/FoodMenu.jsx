import React from 'react'

const FoodMenu = () => {
    return (
        <>
            {/* Section Header */}
            <div className="text-center mt-[100px]">
                <div className="flex gap-3 justify-center">
                    <div className="text-[20px] font-greavibes">Special</div>
                    <div className="text-[20px] font-greavibes">Food</div>
                    <div className="text-[20px] font-greavibes">In</div>
                    <div className="text-[20px] font-greavibes">Town</div>
                </div>

                <div className="text-[40px] text-[#F3D382] font-serif">Our Specialities</div>
                <div className="text-[18px] font-sans my-[16px] text-gray-300">
                    Authentic food from our restaurant served <br /> with high quality ingredients
                </div>
            </div>

            {/* Menu Categories */}
            <div className="flex flex-wrap justify-center gap-[12px] sm:gap-[20px] mb-[50px]">
                <div className="bg-[#F5BE32] w-[144px] h-[50px] text-black text-md py-[12px] text-center">
                    Specialities
                </div>
                <div className="border border-white text-white w-[144px] h-[50px] hover:bg-[#F5BE32] hover:text-black hover:border-none text-md py-[12px] text-center">
                    Homestyle Sushi
                </div>
                <div className="border border-white text-white w-[144px] h-[50px] hover:bg-[#F5BE32] hover:text-black hover:border-none text-md py-[12px] text-center">
                    Steak
                </div>
                <div className="border border-white text-white w-[144px] h-[50px] hover:bg-[#F5BE32] hover:text-black hover:border-none text-md py-[12px] text-center">
                    With Rice
                </div>
                <div className="border border-white text-white w-[144px] h-[50px] hover:bg-[#F5BE32] hover:text-black hover:border-none text-md py-[12px] text-center">
                    Cocktails
                </div>
                <div className="border border-white text-white w-[144px] h-[50px] hover:bg-[#F5BE32] hover:text-black hover:border-none text-md py-[12px] text-center">
                    Wine
                </div>
                <div className="border border-white text-white w-[144px] h-[50px] hover:bg-[#F5BE32] hover:text-black hover:border-none text-md py-[12px] text-center">
                    Appetizer
                </div>
            </div>


            <div className="flex flex-col sm:flex-col md:flex-row gap-[30px] md:gap-[50px] justify-center items-center">
                {/* Image */}
                <div className="w-full md:w-auto flex justify-center">
                    <img
                        src="/images/Mask group (3).png"
                        alt="Dragon Sushi"
                        className="w-[250px] sm:w-[300px] md:w-auto"
                    />
                </div>

                {/* Text Content */}
                <div className="text-center md:text-left">
                    <h3 className="text-[22px] sm:text-[25px] uppercase text-[#F3D382] font-bold font-cinzel">
                        Dragon Sushi
                    </h3>
                    <p className="text-[16px] sm:text-[18px] md:text-[20px] text-[#D9D9D9] mt-[10px]">
                        Ingredients: Lorem ipsum dolor sit amet, <br /> consectetur adipiscing
                        elit. Etiam ut imperdiet <br /> lectus. Donec vitae vulputate nunc, in
                        laoreet <br /> urna.
                    </p>
                    <h3 className="text-[#F3D382] font-cinzel font-bold text-[28px] sm:text-[32px] md:text-[35px] mt-[30px]">
                        $50
                    </h3>
                </div>
            </div>


            <div className="flex flex-col-reverse md:flex-row gap-[30px] md:gap-[50px] justify-center items-center">
                {/* Text Content */}
                <div className="text-center md:text-left">
                    <h3 className="text-[22px] sm:text-[25px] uppercase text-[#F3D382] font-bold font-cinzel">
                        Creamy Sushi
                    </h3>
                    <p className="text-[16px] sm:text-[18px] md:text-[20px] text-[#D9D9D9] mt-[10px]">
                        Ingredients: Lorem ipsum dolor sit amet, <br /> consectetur adipiscing elit. Etiam ut imperdiet <br /> lectus. Donec vitae vulputate nunc, in laoreet <br /> urna.
                    </p>
                    <h3 className="text-[#F3D382] font-cinzel font-bold text-[28px] sm:text-[32px] md:text-[35px] mt-[30px]">
                        $50
                    </h3>
                </div>

                {/* Image */}
                <div className="w-full md:w-auto flex justify-center">
                    <img
                        src="/images/Mask group (4).png"
                        alt="Creamy Sushi"
                        className="w-[250px] sm:w-[300px] md:w-auto"
                    />
                </div>
            </div>


            <div className="flex flex-col md:flex-row gap-[30px] md:gap-[50px] justify-center items-center">
                {/* Image */}
                <div className="w-full md:w-auto flex justify-center">
                    <img
                        src="/images/Mask group (5).png"
                        alt="Roll Salmon Sushi"
                        className="w-[250px] sm:w-[300px] md:w-auto"
                    />
                </div>

                {/* Text Content */}
                <div className="text-center md:text-left">
                    <h3 className="text-[22px] sm:text-[25px]  uppercase text-[#F3D382] font-bold font-cinzel">
                        Roll Salmon Sushi
                    </h3>
                    <p className="text-[16px] sm:text-[18px] md:text-[20px] text-[#D9D9D9] mt-[10px]">
                        Ingredients: Lorem ipsum dolor sit amet, <br /> consectetur adipiscing elit. Etiam ut
                        imperdiet <br /> lectus. Donec vitae vulputate nunc, in laoreet <br /> urna.
                    </p>
                    <h3 className="text-[#F3D382] font-cinzel font-bold text-[28px] sm:text-[32px] md:text-[35px] mt-[30px]">
                        $50
                    </h3>
                </div>
            </div>

        </>
    )
}

export default FoodMenu
