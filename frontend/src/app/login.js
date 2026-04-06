import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Login() {
  return (
    <div className="flex min-h-screen">
      
      {/* Lado esquerdo */}
      <div className="hidden md:flex w-1/2 bg-blue-600 text-white flex-col items-center justify-center p-10">
        <h1 className="text-3xl font-bold mb-4">TaskFlow</h1>
        <p className="text-center max-w-sm">
          Entre na sua conta e continue organizando suas tarefas.
        </p>
      </div>

      {/* Lado direito */}
      <div className="w-full bg-green-500 hover:bg-green-600 text-whit">
        
        <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-sm">
          
          <h1 className="text-2xl font-bold mb-6 text-center">
            Login
          </h1>

          <form className="space-y-4">
            <Input type="email" placeholder="Email" />
            <Input type="password" placeholder="Senha" />

            <Button className="w-full">
              Entrar
            </Button>
          </form>

          <p className="text-sm text-center mt-4">
            Não tem conta?{" "}
            <Link href="/cadastro" className="text-blue-600 font-semibold">
              Cadastre-se
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}