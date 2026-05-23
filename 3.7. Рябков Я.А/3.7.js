"use strict";
var Priority;
(function (Priority) {
    Priority["LOW"] = "low";
    Priority["MEDIUM"] = "medium";
    Priority["HIGH"] = "high";
})(Priority || (Priority = {}));
var Status;
(function (Status) {
    Status["ACTIVE"] = "active";
    Status["INACTIVE"] = "inactive";
})(Status || (Status = {}));
const user = {
    name: '',
    status: Status.ACTIVE,
    todos: [],
    changeStatus(newStatus) {
        this.status = newStatus;
        console.log(`User status changed to ${newStatus}`);
    },
    addTodo(todo, priority = Priority.MEDIUM) {
        this.todos.push({ todo, priority });
        console.log(`Todo added: ${todo} (Priority: ${priority})`);
    },
    displayTodos() {
        console.log(`Todos for ${this.name}:`);
        this.todos.forEach(item => {
            console.log(`${item.todo} (Priority: ${item.priority})`);
        });
    },
    displayActiveTodos() {
        console.log(`Active Todos for ${this.name}:`);
        this.todos
            .filter(item => item.priority !== Priority.HIGH)
            .forEach(item => {
            console.log(`${item.todo} (Priority: ${item.priority})`);
        });
    }
};
user.name = 'John';
user.changeStatus(Status.ACTIVE);
user.addTodo('take delivery', Priority.HIGH);
user.addTodo('stocktaking', Priority.HIGH);
user.addTodo('collect the order');
user.addTodo('throw out the trash', Priority.LOW);
user.displayTodos();
user.displayActiveTodos();
user.changeStatus(Status.INACTIVE);
