import { useEffect, useRef } from "react";
import gsap from "gsap";

const Counter = ({ value }) => {

    const ref = useRef();

    useEffect(() => {

        gsap.fromTo(
            ref.current,
            { innerText: 0 },
            {
                innerText: value,
                duration: 2,
                snap: { innerText: 1 },
                ease: "power3.out"
            }
        );

    }, [value]);

    return (

        <div>
            

            <h2
                ref={ref}
                className="text-[12rem] font-[M1] font-bold text-[#C1121F]"
            >
                0
            </h2>
        </div>
    );
};

export default Counter;