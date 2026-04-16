import { useContext } from "react"
import { useMutation } from "@tanstack/react-query"
import { login } from "../service/loginService"
import { AuthContext } from "../../../context/AuthContext"
import { useNavigate } from "react-router-dom"

const useLogin = () => {
    const auth = useContext(AuthContext)
    const navigate = useNavigate()

    const mutation = useMutation({
        mutationFn: ({ username, password }: { username: string, password: string }) =>
            login(username, password),
        onSuccess: (data) => {
            auth?.handleLogin(data.data.accessToken)
            navigate("/product")
            auth?.handleUser(data.data.user)
        }
    })

    return mutation
}

export default useLogin