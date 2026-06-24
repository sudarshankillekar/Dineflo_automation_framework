import { test } from '@playwright/test';

test('reverse an String',async() =>{

  const name = 'sudarshan';
  const splitedname = name.split('');
  
  console.log(splitedname)

  let start = 0;
  let end  = name.length-1;

  while(start<end){
  
    const temp = splitedname[start];
    splitedname[start] = splitedname[end]
    splitedname[end] = temp;
    start++;
    end--;
  }

  const reversed = splitedname.join('');

  console.log(reversed)



})