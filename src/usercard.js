import React, { useState } from 'react';
function Usercard(props) {
const [list,setlist]=useState([1,2]);
const [myobj,setmyobj]=useState({firstname:"tcr",age:19});
function recsth(e,num) {
    e.preventDefault();
    console.log(e);
    console.log('num='+num);

}

return(
    <div>
        <h1>{list}</h1>
        <p>{myobj.firstname}</p>
        <p>{myobj.age}</p>
        <button onClick={(e)=>recsth(e,4)}>记录</button>
        <button onClick={()=>setlist([3,4,5])}>改变数组</button>
        <button onClick={()=>setmyobj({firstname:"张三",age:20})}>改变对象</button>


    </div>
)
}
export default Usercard;
