import {create} from 'zustand'

// create store
// const useCounterStore = create((set)=>{
//     return {
//         //state
//         counter :0,
//         //actions( functions to update state)
//         increment:()=>{
//             set((state)=>{
//                 return {counter : state.counter+1}
//             })
//         },
//         decrement:()=>{
//             set((state)=>{
//                 return {counter : state.counter-1}
//             })
//         },
//         reset :()=>{
//             set({counter:0})
//         }
//     }
// })


const useCounterStore = create((set)=>({
    counter:0,
    increment: ()=>set((state)=>({counter : state.counter+1})),
    decrement: ()=>set((state)=>({counter : state.counter-1})),
    reset: ()=>set({counter :0})
}))


export default useCounterStore





