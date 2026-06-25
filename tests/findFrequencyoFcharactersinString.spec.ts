import {test} from '@playwright/test'


test('Find frequency of characters in a String', async()=>{

  const name : string = 'sudarshan';
 
 
  const map = new Map<String,number>();

  for(const names of name){
    if(map.has(names)){
        map.set(names,map.get(names)! + 1);
    }else{
        map.set(names,1)
    }
    
  }

   for(const [key,value] of map){
     console.log(`${key} : ${value}`);
   }

})
