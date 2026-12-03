import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { useLogout } from "@/hooks/useLogout";
import { useMe } from "@/hooks/useMe";
import { LogOut, ShieldCheck, User2Icon } from "lucide-react";
import { useNavigate } from "react-router";
import { toast } from "sonner";

export function HomePage() {
    const { data } = useMe();
    const { mutate } = useLogout();

    const navigate = useNavigate();

    const logoutButton = () => {
        mutate(undefined, {
            onSuccess: () => {
                toast.success("Logged out", {
                    description: "You have been successfully signed out.",
                })
                navigate("/login")
            },
            onError: (err) => {
                toast.error("Logout failed", {
                    description: err.message,
                })
            }
        })
        
    }

    return (
        <>
            <header className="">
                <Card className="rounded-none">
                    <CardHeader>
                        <div className="flex flex-row justify-between items-center">
                            <div className="flex flex-row gap-1 items-center">
                                <ShieldCheck />
                                <CardTitle className="text-2xl">Sentinel</CardTitle>
                            </div>
                            <div className="flex flex-row gap-3 items-center">
                                <div className="flex flex-row gap-1 items-center">
                                    <User2Icon/>
                                    <CardTitle>{data?.user.username}</CardTitle>
                                </div>
                                <Button onClick={logoutButton} variant={"outline"}><LogOut/></Button>
                            </div>
                        </div>
                    </CardHeader>
                </Card>
            </header>
        </>
    )
}

export default HomePage;