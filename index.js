let Todos = [];

window.addEventListener("DOMContentLoaded", ()=>{
    let data = localStorage.getItem("Todos"); 
    if(data) Todos = JSON.parse(data);
  renderTodos();

})

document.getElementById("form").addEventListener("submit", (e) => {
  e.preventDefault(); // stops page refresh
  let inputField = document.getElementById("input");
  let input = inputField.value;

  let todo = {
    id: new Date().getTime().toString(),
    text: input,
    isCompleted: false,
  };

  Todos.push(todo);
  localStorage.setItem("Todos", JSON.stringify(Todos));

  inputField.value = "";
  renderTodos();
});

function renderTodos() {
  let cont = document.getElementsByClassName("todo-container")[0];
  cont.innerHTML = "";

  Todos.forEach((todo) => {
  
    const div = document.createElement("div");
    cont.appendChild(div);
  
    const input = document.createElement("input");
    input.value = todo.text;
    input.type = "text";
    input.classList.add("todo");
    div.appendChild(input);

    if(todo.isCompleted){
        input.style.textDecoration="line-through"
    }

    let completeBtn = document.createElement("button");
    completeBtn.textContent = todo.isCompleted ? "Undo" : "Done";
    completeBtn.classList.add('complete-btn');
    completeBtn.addEventListener("click", ()=>{
        todo.isCompleted = !todo.isCompleted;
        renderTodos();
    })
    div.appendChild(completeBtn);

    let deleteBtn = document.createElement("button");
    deleteBtn.classList.add("delete-btn");
    deleteBtn.textContent = "delete"
    div.appendChild(deleteBtn);

    deleteBtn.addEventListener("click", ()=>{
        Todos = Todos.filter((item)=>
            item.id !== todo.id
        )
        renderTodos();
    })

  });
}
