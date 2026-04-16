import { useContext } from "react"
import { useMutation } from "@tanstack/react-query"
import { login, getCurrentUser } from "../service/loginService"
import { AuthContext } from "../../../context/AuthContext"
import { useNavigate } from "react-router-dom"

const useLogin = () => {
    const auth = useContext(AuthContext)
    const navigate = useNavigate()

    const mutation = useMutation({
        mutationFn: async ({ username, password }: { username: string, password: string }) =>
            login(username, password),
        onSuccess: async (data) => {
            auth?.handleLogin(data.data.accessToken)
            const user = await getCurrentUser()
            auth?.handleUser(user.data)
            navigate("/product")
        }
    })

    return mutation
}

export default useLogin