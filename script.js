let mess=(prompt("1enter your message"))
//console.log(mess,typeof mess)
for(var i=1;i<=6;i++){
  document.write("<h"+i+">"+mess+"</h"+i+">")
}



let n=prompt("enter the number of values ")
let sum=0
for(let i=0;i<n;i++){
    let v=+prompt("enter the value of "+(i+1)+" num")
    sum+=v
    if(v===0||sum>100)
    break

}
console.log(sum)

///////////////3//////////////////

function check(x,y,z){
    if(x%y===0 && x%z===0)
       console.log(x+" is divisible by both "+y+" and " +z)
    else if(x%y===0 && x%z!==0)
      console.log(x+" is divisible by  "+y+" only " )
    else if(x%y!==0 && x%z===0)
      console.log(x+" is divisible by  "+z+" only " )
    else
    console.log(x+" is not divisible by both "+y+" and " +z)

}
let n1=+prompt("enter x")
let n2=+prompt("enter y")
let n3=+prompt("enter z")
check(n1,n2,n3)

////////////////////4///////////
function signature_rangeDisplay(x,y,z)
{
    
    let sum=0

    switch(z){
        case "odd":{
            if(x>y){
                for(x;x>=y;x--){
                    if(x%2!==0){
                        console.log(x)
                        sum+=x
                    }
                }
                console.log("the sum of odd num= "+sum)
                break

            }
            else{
                for(x;x<=y;x++){
                    if(x%2!==0){
                        console.log(x)
                        sum+=x
                    }
                }
                console.log("the sum of odd num= "+sum)
                break
            }

        }
        case "even":{
            if(x>y){
                for(x;x>=y;x--){
                    if(x%2===0){
                        console.log(x)
                        sum+=x
                    }
                }
                console.log("the sum of even num= "+sum)
                break

            }
            else{
                for(x;x<=y;x++){
                    if(x%2===0){
                        console.log(x)
                        sum+=x
                    }
                }
                console.log("the sum of even num= "+sum)
                break
            }
        }
        case"no":{
                if(x<y){
                    for(x;x<=y;x++){
                        
                            console.log(x)
                            sum+=x
                        
                    }
                    console.log("the sum of odd num= "+sum)
                    break
    
                }
                else{
                    for(x;x>=y;x--){//
                        
                            console.log(x)
                            sum+=x
                        
                    }
                    console.log("the sum of  num= "+sum)
                    break
                }

    }
    default:
        console.log("you dont choice ")

}
}
let x=+prompt("enter the first number")
    let y=+prompt("enter the secend number")
    let str=prompt("please choice ood numbers or even numbers or no numbers")
    signature_rangeDisplay(x,y,str)


