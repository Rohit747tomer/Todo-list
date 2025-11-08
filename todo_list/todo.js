 let todoList  = [
    {
      item:'Buy Milk',
      dueDate:'4/09/2024'
    }  ,
    {
      item:'Go to play',
      dueDate:'4/09/2024'
    },
 ];
 displayItems();
 function addTodo(){
 let inputElement = document.querySelector('#todo-input');
 let dateElement = document.querySelector('#todo-date');
 let todoItem = inputElement.value;
 let todoDate = dateElement.value;
 todoList.push({ item:todoItem,dueDate:todoDate});
 // todoList.push({ todoItem});
 inputElement.value ='';
 dateElement.value ='';
 displayItems();
 };

 function displayItems(){
     let containerElement = document.querySelector('.todo-container');
     let newHtml ='';
   for(let i=0; i< todoList.length;i++){ 
     let item = todoList[i].item;
      let dueDate = todoList[i].dueDate;
     //  let {item,dueDate} = todoList[i] ;
     newHtml +=` 
     <span class="text ul">${item}</span>
     <span class="date">${dueDate}</span>
     <button class="button " onclick="todoList.splice(${i},1);displayItems();">Delete</button>
     `;
   }
   containerElement.innerHTML = newHtml ;
 }
 
 



 
 let inputs = document.getElementById("inp");
 let text = document.querySelector(".text"); function Add(){
     if(inputs.value == ""){
         alert("Please Enter Task")
     }else{
         let newEle = document.createElement("ul");
         newEle.innerHTML=`${inputs.value} <i class="fa-solid fa-trash"></i>`;
         text.appendChild(newEle);
         inputs.value="";
         newEle.querySelector("i").addEventListener("click" , remove);
         function remove(){
             newEle.remove()
         }
     }
 }
