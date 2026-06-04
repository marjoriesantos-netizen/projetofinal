import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Home() {
  return (
    <div className="flex min-h-screen">
      
      {/* Lado esquerdo */}
      <div className="hidden md:flex w-1/2 bg-blue-600 text-white flex-col items-center justify-center p-10">
        <h1 className="text-4xl font-bold mb-4">TaskFlow</h1>
        <p className="text-lg text-center max-w-sm">
          Organize suas tarefas, aumente sua produtividade e nunca mais esqueça nada.
        </p>
      </div>

      {/* Lado direito */}
      <div className="flex flex-col items-center justify-center w-full md:w-1/2 bg-gray-100 p-6">
        
        <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-sm text-center">
          <h2 className="text-2xl font-bold mb-6 text-black">Bem-vindo</h2>

          {/* Input adicionado */}
          <Input 
  placeholder="Digite seu email..." 
  className="mb-4 text-black placeholder:text-gray-400 bg-white border border-gray-300 focus:ring-2 focus:ring-blue-500"
/>

         {/* Input adicionado */}
          <Input 
  placeholder="Senha" 
  className="mb-4 text-black placeholder:text-gray-400 bg-white border border-gray-300 focus:ring-2 focus:ring-blue-500"
/>

          <div className="space-y-4">
            <Link href="/login">
              <Button className="w-full bg-green-500 hover:bg-green-600 text-whit">Entrar</Button>
            </Link>

            <Link href="/cadastro">
            <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
  Criar Conta
</Button>
              
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}