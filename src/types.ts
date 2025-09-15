// Define the shape of a Todo Object
export interface Todo {
    id : number 
    text : string
    completed : boolean
}

// Define possible filters with a union type
export type Filter = "all" | "active" | "completed"