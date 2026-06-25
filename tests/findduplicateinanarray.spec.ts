import { test } from '@playwright/test';
import { log } from 'node:console';


test('find duplicate element in an array',async()=>{

     const arr : Number  [] = [1,2,1,3,4,1]; 

     for(let i = 0 ;i<arr.length;i++){
        for(let j =i+1;j<arr.length;j++){
            if(arr[i]==arr[j]){
                console.log(arr[i])
            }
        }
     }
    


})