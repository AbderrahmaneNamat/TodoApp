import React, { useEffect, useState } from 'react'
import './games.css'
import img1 from '../../assets/imgs/1.jpg'
import img2 from '../../assets/imgs/2.jpg'
import img3 from '../../assets/imgs/3.jpg'
import img4 from '../../assets/imgs/4.jpg'
import img5 from '../../assets/imgs/5.jpg'
import img6 from '../../assets/imgs/6.jpg'
import img7 from '../../assets/imgs/7.jpg'
import img8 from '../../assets/imgs/8.jpg'
import img9 from '../../assets/imgs/9.jpg'
import img10 from '../../assets/imgs/10.jpg'
const CardGame = () => {
    const images=[img1,img2,img3,img4,img5,img6,img7,img8,img9,img10,img1,img2,img3,img4,img5,img6,img7,img8,img9,img10]
    const [isActive,setActive]=useState([])
    const [matched,setMatched]=useState([])
    const [totalTrys,setTotalTrys]=useState(0)
    const [founded,setFounded]=useState(0)
    const [stay,setStay]=useState(0)

const ShowCardHandler = (id) => {
  setActive((prev) => {
    if (prev.length === 2 || prev.includes(id)) return prev;

    const next = [...prev, id];

    if (next.length === 2) {
        setTotalTrys(prev=>prev+1)

      const [first, second] = next;

      if (images[first] === images[second]) {
        setMatched((m) => [...m, images[first]]);
        setFounded(prev=>prev+1)
        console.log("pairs");
      }

      setTimeout(() => {
        setActive([]);
      }, 800);
    }

    return next;
  });
};
  return (
    <div className='card-wrapper'>
        <div className='flex justify-around'>
            <div className='count' >TotalTrys:<span key={totalTrys}>{totalTrys /2}</span></div>
            <div className='count' >Founded:<span key={founded}>{founded /2}</span></div>
            <div className='count' >Stay:<span key={10 - founded / 2}>{10 - founded / 2}</span></div>
        </div>
        <div className='card-container'>
            {images.map((img,id)=><div key={id} className='card'onClick={()=>{ShowCardHandler(id)}}><img className={`${isActive.includes(id) || matched.includes(img)  ? "block animate-img":"hidden"}`} src={img}/></div>)}
        </div>
    </div>
  )
}

export default CardGame
