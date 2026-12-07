import AuthForm from "@/components/AuthForm";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import "@/styles/login.css";

function LoginPage() {
  return (
    <div className="relative flex flex-1 flex-col items-center justify-center overflow-hidden px-4 py-16">

      {/* Full background goat image */}
      <Image
        src="/goat.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Login content */}
      <div className="relative z-10 w-full max-w-md">

        <div className="mb-8 text-center text-white">
          <h1 className="mb-2 text-4xl font-bold tracking-tight">
            Welcome Back
          </h1>
          <p className="text-white/80">
            Sign in to continue to GOAT Notes
          </p>
        </div>

        <Card className="rounded-2xl border border-white/20 bg-white/5 p-2 shadow-2xl backdrop-blur-sm dark:bg-black/5">
          <CardHeader className="pb-5 pt-6">
            <CardTitle className="text-center text-2xl font-semibold">
              Login to your account
            </CardTitle>
            <p className="mt-2 text-center text-sm text-muted-foreground text-sky-300">
              Your notes are waiting for you.
            </p>
          </CardHeader>

          <div className="px-4 pb-6">
            <AuthForm type="login" />
          </div>
        </Card>

        <p className="mt-6 text-center text-xs text-white/80">
          Your thoughts, organized in one place.
        </p>
      </div>
    </div>
  );
}

export default LoginPage;
