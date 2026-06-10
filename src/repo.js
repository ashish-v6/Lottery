export function getTicket(n){
    let arr=[];
    for(let i = 0; i < n; i++){
        arr[i] = Math.floor(Math.random() * 10);
    }   
    return arr;
}
export function sum(arr){
    return arr.reduce((curr_ele,sum_ele) => (curr_ele + sum_ele));
}