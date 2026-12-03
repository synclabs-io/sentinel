import { useMe } from "@/hooks/useMe";
import { Spinner } from "./ui/spinner";
import { Navigate, Outlet } from "react-router";

function AuthLoader() {
    return (
        <div className="min-h-screen justify-center items-center flex">
            <Spinner/>
        </div>
    )
}

export function ProtectedRoute() {
    const { data: user, isLoading } = useMe();

    if (isLoading) {
        return <AuthLoader />;
    }

    if (!user) {
        return <Navigate to="/login" replace/>;
    }

    return <Outlet />;
}

export function PublicOnlyRoute() {
    const { data: user, isLoading } = useMe();

    if (isLoading) {
        return <AuthLoader />;
    }

    if (user) {
        return <Navigate to="/" replace/>;
    }

    return <Outlet />;
}