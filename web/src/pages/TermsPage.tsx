import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router";

export function TermsPage() {
    const navigate = useNavigate();

    return (
        <>
            <div className="min-h-screen justify-center items-center flex px-4">
                <Card className="w-full max-w-2xl">
                    <CardHeader>
                        <CardTitle>Terms of Service</CardTitle>
                        <CardDescription>Last updated: December 2026</CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-5">
                        <div className="flex flex-col gap-3">
                            <div className="flex flex-col gap-1">
                                <Label className="text-base font-semibold">1. Acceptance of Terms</Label>
                                <CardDescription className="text-base">By accessing or using Sentinel, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use the service.</CardDescription>
                            </div>
                            <div className="flex flex-col gap-1">
                                <Label className="text-base font-semibold">2. User Accounts</Label>
                                <CardDescription className="text-base">You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. Notify us immediately if you suspect any unauthorized access.</CardDescription>
                            </div>
                            <div className="flex flex-col gap-1">
                                <Label className="text-base font-semibold">3. Acceptable Use</Label>
                                <CardDescription className="text-base">You agree not to misuse the platform, attempt to disrupt its infrastructure, reverse engineer the service, or use it for any unlawful purposes.</CardDescription>
                            </div>
                            <div className="flex flex-col gap-1">
                                <Label className="text-base font-semibold">4. Disclaimer & Limitation of Liability</Label>
                                <CardDescription className="text-base">Sentinel is provided on an "as is" and "as available" basis without warranties of any kind. We are not liable for any indirect or consequential damages arising from your use of the service.</CardDescription>
                            </div>
                        </div>
                        <Button  onClick={() => navigate(-1)} variant={"outline"}>Back</Button>
                    </CardContent>
                </Card>
            </div>
        </>
    )
};

export default TermsPage;