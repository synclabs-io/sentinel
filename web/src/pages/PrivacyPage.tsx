import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router";

export function PrivacyPage() {
    const navigate = useNavigate();

    return (
        <>
            <div className="min-h-screen justify-center items-center flex px-4">
                <Card className="w-full max-w-2xl">
                    <CardHeader>
                        <CardTitle>Privacy Policy</CardTitle>
                        <CardDescription>Last updated: December 2026</CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-5">
                        <div className="flex flex-col gap-3">
                            <div className="flex flex-col gap-1">
                                <Label className="text-base font-semibold">1. Information We Collect</Label>
                                <CardDescription className="text-base">We collect only the information necessary to provide our service, including your username, hashed credentials, and basic technical logs required for security and session management.</CardDescription>
                            </div>
                            <div className="flex flex-col gap-1">
                                <Label className="text-base font-semibold">2. How We Use Your Information</Label>
                                <CardDescription className="text-base">Your data is used solely to authenticate your account, maintain active sessions, protect against abuse, and improve platform stability. We do not sell your personal data to third parties.</CardDescription>
                            </div>
                            <div className="flex flex-col gap-1">
                                <Label className="text-base font-semibold">3. Cookies & Sessions</Label>
                                <CardDescription className="text-base">We use essential session cookies or tokens strictly to keep you signed in and secure your requests.</CardDescription>
                            </div>
                            <div className="flex flex-col gap-1">
                                <Label className="text-base font-semibold">4. Data Security & Deletion</Label>
                                <CardDescription className="text-base">Passwords are stored using strong cryptographic hashing. You may request deletion of your account and associated data at any time.</CardDescription>
                            </div>
                        </div>
                        <Button  onClick={() => navigate(-1)} variant={"outline"}>Back</Button>
                    </CardContent>
                </Card>
            </div>
        </>
    )
};

export default PrivacyPage;