import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Cadastro() {
  return (
    <div className="flex min-h-screen">
      
      {/* Lado esquerdo */}
      <div className="hidden md:flex w-1/2 bg-blue-600 text-white flex-col items-center justify-center p-10">
        <h1 className="text-3xl font-bold mb-4">TaskFlow</h1>
        <p className="text-center max-w-sm">
          Crie sua conta e comece a organizar suas tarefas hoje mesmo.
        </p>
      </div>

      {/* Lado direito */}
      <div className="flex items-center justify-center w-full md:w-1/2 bg-gray-100 p-6">
        
        <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-sm">
          
          <h1 className="text-2xl font-bold mb-6 text-center">
            Criar Conta
          </h1>

          <form className="space-y-4">
            <Input placeholder="Nome" />
            <Input type="email" placeholder="Email" />
            <Input type="password" placeholder="Senha" />

            <Button className="w-full">
              Cadastrar
            </Button>
          </form>

          <p className="text-sm text-center mt-4">
            Já tem conta?{" "}
            <Link href="/login" className="text-blue-600 font-semibold">
              Fazer login
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}