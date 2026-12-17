import { createContext, useContext, useEffect, useState } from "react";

import authService from "../services/AuthService";

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)
    const [isLoading, setIsLoading] = useState(true)

    async function refreshUser() {
        try {
            const currentUser = await authService.getCurrentUser()
            setUser(currentUser)
        } catch (error) {
            setUser(null)
        } finally {
            setIsLoading(false)
        }
    }

    async function login(email, password) {
        const authentiatedUser = await authService.login(email, password)

        setUser(authentiatedUser)

        return authentiatedUser
    }

    async function logout() {
        await authService.logout()
        setUser(null)
    }

    useEffect(() => {
        refreshUser()
    }, [])

    const value = {
        user,
        isAuthenticated: Boolean(user),
        isLoading,
        login,
        logout
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(AuthContext)

    if(!context) {
        throw new Error('useAuth must be used within an AuthProvider')
    }

    return context
}