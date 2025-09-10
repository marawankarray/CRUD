//function get total
//function create product
//save data in localstorage
//clear inputs after use
//read
//count
//delete
//update
//search
//clean data

let title=document.getElementById('title');
let price=document.getElementById('price');
let taxes=document.getElementById('taxes');
let ads=document.getElementById('ads');
let discount=document.getElementById('discount');
let total=document.getElementById('total');
let count=document.getElementById('count');
let category=document.getElementById('category');
let submit=document.getElementById('submit');
let mode='create';
let tmp;
//eltotal small eftkr total.innerhtml ashan t3adelha

function gettotal(){
   if(price.value !=''){
       let result=(+price.value+ +taxes.value+ +ads.value)- +discount.value;
       total.innerHTML=result;  
       total.style.background='green';
    }else{
        total.style.background='#531919ff';
        total.innerHTML=''
        
    }
}
gettotal()
//saving array in diffrent array in local storage
let dataprod = [];

if( localStorage.getItem('key')!= null){

    dataprod = JSON.parse(localStorage.getItem('key'));
       
}
else{
   let dataprod = [];
}

//submit.onclick = function(){}; // this is the syntax for onclick even
//same btn for update ,, main btn for multipale tasks

submit.onclick =function () { //submit function for create your data inside the array
    total.style.background='#531919ff';
    let innerdata={
        title:title.value.toLowerCase(),
        price:price.value,
        taxes:taxes.value,
        ads:ads.value,
        discount:discount.value,
        total:total.innerHTML,
        count:count.value,
        category:category.value
        
    }
    if(title.value !='' && price.value !=''){
            if(mode=='create'){
                if(innerdata.count>1){ //forcount if more than 1
                    for(i=0;i<innerdata.count;i++){
                dataprod.push(innerdata);

                    }
                }
                else{ //for count 1 or less
                    dataprod.push(innerdata)
                }
                localStorage.setItem('key', JSON.stringify(dataprod)); //saving data from opject to innerdata(array) to dataprod(localstorage array)
                console.log(dataprod);
            }

            else{
                dataprod[tmp]=innerdata;
                mode='create'
                submit.innerHTML=`Create`
                count.style.display='block'
            }

            clearData() // for clear data after submite
            readData() //to see data in table after submite
            
    }

    }
    




function clearData(){ // for clear data after submite
    title.value='';
    price.value='';
    taxes.value='';
    ads.value='';
    discount.value='';
    total.innerHTML='';
    count.value='';
    category.value='';
}

function readData(){ //to see data in table after submite
    let table='';
    for(let i=0;i<dataprod.length;i++){ //loop to all the array
        table+=` <tr>
                <td>${i+1}</td>
                <td>${dataprod[i].title}</td>
                <td>${dataprod[i].price}</td>
                <td>${dataprod[i].taxes}</td>
                <td>${dataprod[i].ads}</td>
                <td>${dataprod[i].discount}</td>
                <td>${dataprod[i].total}</td>
                <td>${dataprod[i].category}</td>
                <td><button onclick="update(${i})" id="update">update</button></td>
                <td><button onclick="deletedata(${i})" id="delete">delete</button></td>
                </tr>`;
    }
    document.getElementById('tbody').innerHTML=table;
    let btndelete=document.getElementById('deletedata')
    if(dataprod.length > 0){
                   btndelete.innerHTML=
                   `<button onclick="deleteall()">delete all(${dataprod.length})</button>`
    }else{
       btndelete.innerHTML=''
    }
} 
 

 
  function deletedata(i){
    dataprod.splice(i,1)
    localStorage.setItem('key', JSON.stringify(dataprod));
    readData();
  }

 function deleteall(){
    dataprod.splice(0);
    localStorage.removeItem('key');
    readData();
 }
 readData();
function update(i){

        // Fill form fields with selected product data for editing
        title.value = dataprod[i].title;
        price.value = dataprod[i].price;
        taxes.value = dataprod[i].taxes;
        ads.value = dataprod[i].ads;
        discount.value = dataprod[i].discount;
        category.value = dataprod[i].category;
        count.style.display = 'none';
        gettotal();

        // Set mode to update and store index
        submit.innerHTML = 'Update';
        mode = 'update';
        tmp = i;
        scroll({
            top: 0,
            behavior:"smooth",
        })
        gettotal();
}

//search
let search=document.getElementById('search')
 let searchmood='title';
 function getsearch(id){
    if(id=='searchtitle'){
        searchmood='title'
        search.placeholder='Title search'
    }else{
        searchmood='category'
        search.placeholder='Category search'
    }
    search.value=''
    search.focus()
    readData();
 }


 function searchdata(value){
    let table='';
    

    if(searchmood=='title'){

        for(let i=0 ; i<dataprod.length ; i++){

            if(dataprod[i].title.includes(value.toLowerCase())){
                table+=` <tr>
                <td>${i}</td>
                <td>${dataprod[i].title}</td>
                <td>${dataprod[i].price}</td>
                <td>${dataprod[i].taxes}</td>
                <td>${dataprod[i].ads}</td>
                <td>${dataprod[i].discount}</td>
                <td>${dataprod[i].total}</td>
                <td>${dataprod[i].category}</td>
                <td><button onclick="update(${i})" id="update">update</button></td>
                <td><button onclick="deletedata(${i})" id="delete">delete</button></td>
                </tr>`;
            }
        }

            



    }



    else{
 for(let i=0 ; i<dataprod.length ; i++){

            if(dataprod[i].category.includes(value.toLowerCase())){
                table+=` <tr>
                <td>${i}</td>
                <td>${dataprod[i].title}</td>
                <td>${dataprod[i].price}</td>
                <td>${dataprod[i].taxes}</td>
                <td>${dataprod[i].ads}</td>
                <td>${dataprod[i].discount}</td>
                <td>${dataprod[i].total}</td>
                <td>${dataprod[i].category}</td>
                <td><button onclick="update(${i})" id="update">update</button></td>
                <td><button onclick="deletedata(${i})" id="delete">delete</button></td>
                </tr>`;
            }


        }


    }
    
document.getElementById('tbody').innerHTML=table;

 }
