// import React from 'react'
// import { useState, useEffect } from "react";


// const TextChange = () => {

//     const  texts = ["Hi,I'm Revati","Hi,I'm Revati","Hi,I'm Revati"]
//     const [currentText,setCurrentText]= useState("");
//     const [endValue,setendValue]=useState(true);
//     const[isForward,setIsForward]=useState(true);
//     const[index,setIndex]=useState(0);

//     useEffect(() => {
//         const intervalid=setInterval(() =>{
//             setCurrenText(texts[index].substring(0,endvalue));
//             if(isForward){
//                 setendValue((prev) => prev + 1);
//             }else{
//                 setendValue((prev) => prev - 1);
//             }
//             if(endValue > texts[index].length + 10){
//                 setIsForward(false)
//             }
//             if(endValue < 2.1){
//                 setIsForward(true)
//                 setIndex((prev)=>prev&texts.length)
//             }

//         }, 50);
//         return () =>clearInterval(intervalid);
    
//     },[endV,isForward,inde,texts]);

// return <div className="transition ease duration-300">{currentText}</div>

  
// };

// export default TextChange;




import React from "react";
import { useState, useEffect } from "react";

const TextChange = () => {

  const texts = ["Hi, I'm Revati", "Hi, I'm Revati", "Hi, I'm Revati"];

  const [currentText, setCurrentText] = useState("");
  const [endValue, setEndValue] = useState(0);
  const [isForward, setIsForward] = useState(true);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {

      // 🔴 typo fix: setCurrenText → setCurrentText
      setCurrentText(texts[index].substring(0, endValue));

      if (isForward) {
        setEndValue((prev) => prev + 1);
      } else {
        setEndValue((prev) => prev - 1);
      }

      if (endValue > texts[index].length + 10) {
        setIsForward(false);
      }

      if (endValue < 1) {
        setIsForward(true);
        // 🔴 & operator fix
        setIndex((prev) => (prev + 1) % texts.length);
      }

    }, 50);

    return () => clearInterval(intervalId);

  // 🔴 dependency names fix
  }, [endValue, isForward, index, texts]);

  return (
    <div className="transition ease duration-300">
      {currentText}
    </div>
  );
};

export default TextChange;
