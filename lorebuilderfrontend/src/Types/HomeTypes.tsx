export type AccountHome = {
    id: number,
    username: string,
    password: string,
    dateOfBirth: Date, 
    dateCreated: Date,
    lastLoggedIn: Date,
    loggedIn: boolean
}

export type AccountHomeStore = Omit<AccountHome, "loggedIn">;