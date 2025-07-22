import { loadUser } from "../contexts/authContext.js"
import { useDispatch } from "react-redux"
import { useEffect } from "react"

// This file is to load the user data (if there is one) from the LocalStorage and put that data in the global state
export const useLoadUser = () => {
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(loadUser());
    }, [dispatch])
}