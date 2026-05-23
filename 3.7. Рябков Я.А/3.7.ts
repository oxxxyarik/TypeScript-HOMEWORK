enum Priority {
    LOW = 'low',
    MEDIUM = 'medium',
    HIGH = 'high'
}

enum Status {
    ACTIVE = 'active',
    INACTIVE = 'inactive'
}

interface TodoItem {
    todo: string;
    priority: Priority;
}

interface User {
    name: string;
    status: Status;
    todos: TodoItem[];
    changeStatus(newStatus: Status): void;
    addTodo(todo: string, priority?: Priority): void;
    displayTodos(): void;
    displayActiveTodos(): void;
}

const user: User = {
    name: '',
    status: Status.ACTIVE,
    todos: [],

    changeStatus(newStatus: Status) {
        this.status = newStatus;
        console.log(`User status changed to ${newStatus}`);
    },

    addTodo(todo: string, priority: Priority = Priority.MEDIUM) {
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
