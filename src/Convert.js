import React, { useEffect, useState } from 'react'
import {Button, Form, Select} from 'antd';
import Input from 'antd/es/input/Input';
import Card from 'antd/es/card/Card';
import { TbCoins } from "react-icons/tb";

function Convert() {
      const apiUrl='https://api.coingecko.com/api/v3/exchange_rates';
     const defaultValue='Bitcoin'
     const[finalResult,setFinalResult]=useState('0');
      const [cryptoList, setCryptoList]=useState([]);
    // const names=[  { value: 'jack', label: 'Jack' },
    //     { value: 'lucy', label: 'Lucy' },
    //     { value: 'Yiminghe', label: 'yiminghe' },
    //     ];
       const [inputVal,setInputVal]= useState( "0")
       const[firstSelect,setFirstSelect]=useState(defaultValue)
       const[secondSelect,setSecondSelect]=useState(defaultValue)
        useEffect(()=>{
            fetchData();

        },[])

        async function fetchData() {
            const response= await fetch(apiUrl);
            const jsonData= await response.json();
            const data=jsonData.rates;
          //   const tempArray=[];
          //  Object.entries(data).forEach(item=>{
          //         const tempObj={
          //           value:item[1].name,
          //           label:item[1].name,
          //           rate:item[1].value,
          //         }
          //         tempArray.push(tempObj);
          //  })
          const tempArray= Object.entries(data).map(item=>{
            return  {
                value:item[1].name,
                  label:item[1].name,
                  rate:item[1].value,
            }
          }
          )
          setCryptoList(tempArray);
           
        
        }
        useEffect(()=>{
          if(cryptoList.length==0){return;}
          const firstRate=cryptoList.find(item=>{return item.value===firstSelect;}
            
          ).rate;
          const secondRate=cryptoList.find(item=>{return item.value===secondSelect;}
            
          ).rate;
          // console.log(secondRate)
          // console.log(firstRate)

            const res=(inputVal*secondRate)/firstRate;
            setFinalResult(res);
        },[inputVal,firstSelect,secondSelect])



  return (
    <div className='container'>
        <Card className='crypto-card' title={<h1><TbCoins />Crypto Converter</h1>}>
          <Form>
            <Form.Item>
                <Input onChange={e=>setInputVal(e.target.value)}></Input>
            </Form.Item>
          </Form>
          <div className='select-box'>
            <Select style={{width:'120px'}} onChange={val=>setFirstSelect(val)}defaultValue={defaultValue}options={cryptoList} />
          <Select style={{width:'120px'}} onChange={val=>setSecondSelect(val)}defaultValue={defaultValue} options={cryptoList} />
         
          </div>
          <p>{inputVal} {firstSelect}={finalResult} {secondSelect}</p>
          
        </Card>
       
         </div>
  )
}

export default Convert