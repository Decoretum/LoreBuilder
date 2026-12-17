let initialState = {
    // Account
    // DOB is date on DB
    account: {
        id: '',
        userName: '',
        password: '',
        dateOfBirth: new Date(),
        dateCreated: new Date(),
        lastLoggedIn: new Date()
    },
}

export default function userReducer(
    state = initialState, 
    action : {type: string, payload: any}) 
    {
    switch (action.type) {
        case '/login': {
            return {
                ...state,
                account: {
                    ...action.payload.account
                }
            }
        }

        case '/logout' : {
            return {
                ...state,
                account: {
                    ...action.payload.account
                }
            }
        }

        default:
            return state
    }
}