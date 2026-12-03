import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Link, useNavigate } from "react-router"

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { RegisterSchema, type RegisterTypeSchema } from "@/schemas/register"
import { toast } from "sonner"
import { Spinner } from "@/components/ui/spinner"
import { useLogin } from "@/hooks/useLogin"

export function LoginPage() {
    const { mutate, isPending } = useLogin();

    const { register, handleSubmit, formState: { errors }, reset } = useForm<RegisterTypeSchema>({
        resolver: zodResolver(RegisterSchema)
    });

    const navigate = useNavigate();

    const onSubmit = async (data: RegisterTypeSchema) => {
        mutate(data, {
            onError: (err) => {
                toast.error("Sign in failed.", {
                    description: err.message,
                })
            },
            onSuccess: () => {
                toast.success("Welcome back", {
                    description: "You have successfully signed in.",
                })
                navigate("/");
            }
        });
        reset();
    };

    return (
        <>
            <div className="min-h-screen justify-center items-center flex px-4">
                <Card className="w-full max-w-sm">
                    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
                        <CardHeader>
                            <CardTitle>Sign in</CardTitle>
                            <CardDescription>Enter your credentials to access your account</CardDescription>
                        </CardHeader>
                        <CardContent className="flex flex-col gap-5">
                            <div className="flex flex-col gap-3">
                                <div className="flex flex-col gap-3">
                                    <Label>Username</Label>
                                    <Input {...register("username")} placeholder="johndoe"></Input>
                                    {errors.username && (
                                        <p className="text-red-500">{errors.username.message}</p>
                                    )}
                                </div>
                                <div className="flex flex-col gap-3">
                                    <Label>Password</Label>
                                    <Input {...register("password")} placeholder="••••••••" type="password"></Input>
                                    {errors.password && (
                                        <p className="text-red-500">{errors.password.message}</p>
                                    )}
                                </div>
                            </div>
                            <Button disabled={isPending} type="submit">
                                {isPending ? <Spinner /> : "Sign in"}
                            </Button>
                        </CardContent>
                        <CardFooter className="flex flex-col gap-1 items-center text-center">
                            <CardDescription className="text-center">
                                Don't have an account?{" "}
                                <Link className="underline hover:opacity-80" to="/registration">Create account</Link>
                            </CardDescription>
                            <CardDescription>
                                By clicking continue, you agree to our{" "}
                                <Link className="underline hover:opacity-80" to="/terms">Terms of Service</Link> and{" "} <Link className="underline hover:opacity-80" to="/privacy">Privacy Policy</Link>.
                            </CardDescription>
                        </CardFooter>
                    </form>
                </Card>
            </div>
        </>
    )
};

export default LoginPage;