import { useRef } from "react";

const RefEx=()=>{
  const inputRef = useRef();
  const email=useRef();
  const textRef = useRef();

  const showText = () => {
     inputRef.current.value;
     if(!inputRef.current.value){
     alert("Please enter some text");
     } else if((!email.current.value).includes('@') || (!email.current.value).includes('gmail.com')){
       alert("incorrect email format");
     }
     else{
        textRef.current.innerText = `Name: ${inputRef.current.value} Email: ${email.current.value}`;
     }
  };

  return (
    <div>
      <input type="text" ref={inputRef} /><br/>
      <input type="email" ref={email} /><br/>
      <button onClick={showText}>Show</button>

      <h2 ref={textRef}></h2>
    </div>
  );
}

export default RefEx;