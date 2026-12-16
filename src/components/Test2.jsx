
function Test2(){

    //state

    // actions
    const testEventHandle=()=>{
        console.log("event listener working")
    }

    const testEventhandleAgain=(x)=>{
        console.log("x is ",x)
    }
    //return a react element
    return(
        <div>
            <h1 className="text-3xl">Hello</h1>
            <button className="bg-sky-200 p-3" onClick={testEventHandle}>Click-1</button>

             <button className="bg-green-200 p-3 mt-5" onClick={()=>testEventhandleAgain(10)}>Click-2</button>
        </div>
    )

}

export default Test2
