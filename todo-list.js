const todolist = JSON.parse(localStorage.getItem('todolist')) || [{
  name: 'vishnu',
  dueDate: '07-01-2026'
}, {
  name: 'vardhan',
  dueDate: '07-01-2026'
}];

rendertodolist();

function rendertodolist() {
  let todolistHTML = '';

  for (let i = 0; i < todolist.length; i++) {
    const todoObject = todolist[i];
    //const name= todoObject.name;
    // const dueDate = todoObject.dueDate;
    const { name, dueDate } = todoObject;
    const html = ` 
      <div>${name}</div>
      <div>${dueDate}</div>
      <button onclick =
      "
      deleteTodo(${i});
      " 
    class = "delete-todo-button">Delete</button> 
  `;
    todolistHTML += html;
  }

  document.querySelector('.js-todo-list')
    .innerHTML = todolistHTML;

document.querySelector('.js-name-input').value = '';
}

  function deleteTodo(index){
    todolist .splice(index,1);
    localStorage.setItem('todolist', JSON.stringify(todolist));
      rendertodolist();
  }

function addTodo() {
  const name = document.querySelector('.js-name-input').value;
  const dueDate = document.querySelector(".js-due-date-input").value;

  todolist.push({
    //name: name,
    //dueDate: dueDate
    name,
    dueDate
  });


localStorage.setItem('todolist', JSON.stringify(todolist));


  rendertodolist();


}