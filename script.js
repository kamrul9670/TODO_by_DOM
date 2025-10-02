// Global array jisme sab tasks store honge
let tasks = [];

function addTask() {
  console.log("click it success");

  const input = document.querySelector("input");
  const value = input.value.trim(); // trim = extra spaces hata dega

  if (value !== "") {
    // ✅ Object ke form me store karenge
    const newTask = {
      id: Date.now(), // unique id
      text: value
    };

    tasks.push(newTask); // array me object store
    setTask();           
    input.value = "";    
  }
}

function setTask() {
  const taskItem = document.querySelector("#task-item");
    
  taskItem.innerHTML = ""; // purana content clear

  
  tasks.forEach((task, index) => {
    const div = document.createElement("div");

    div.innerHTML = `
      ${index + 1}. ${task.text} 
      <p style="background-color: yellow; margin-left: 30px;   display: inline;  " >
        ye id se node delete/update kar sakta hu
      </p> 
      <b style = "margin-left : 20px">ID:</b> ${task.id}
    `;

    taskItem.appendChild(div);

    // ✅ Delete button
    const btn = document.createElement("button");
    btn.innerText = "Delete";
    btn.style.marginLeft = "10px";

    btn.onclick = () => deleteItem(task.id); // ✅ ab task.id milega

    div.appendChild(btn);

    
      //update btn 

   const updateBtn = document.createElement("button");
updateBtn.innerText = "Update";
updateBtn.style.marginLeft = "10px";

updateBtn.onclick = () => {
  const newText = prompt("Enter new text:", task.text);
  if (newText) {
    updateItem(task.id, newText);
  }
};

div.appendChild(updateBtn);





  });
}

function deleteItem(id) {
  // ✅ array se jis id ka match hoga use remove kar denge
  tasks = tasks.filter((task) => task.id !== id);
  setTask();    // UI Update
}


function updateItem(id, newText) {
  tasks = tasks.map(task => 
    task.id === id ? { ...task, text: newText } : task
  );
  setTask();    //UI Update
}
