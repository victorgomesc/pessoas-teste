"use client";

import { useState } from "react";
import PessoaFormCard from "@/components/CadastroForm";
import DeleteForm from "@/components/DeleteForm";
import SearchForm from "@/components/SearchForm";
import PessoaUpdateForm from "@/components/UpdateForm";


export default function Home() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div
      className="flex h-screen items-center justify-center p-6"
      style={{
        backgroundImage: "url('/bg.jpeg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {!selected && (
        <div className="grid grid-cols-2 gap-6 w-[600px]">
          <button
            onClick={() => setSelected("create")}
            className="flex items-center justify-center rounded-2xl bg-black/60 p-8 text-white font-bold text-xl shadow-lg hover:bg-black/80 transition"
          >
            ➕ Cadastrar Pessoa
          </button>
          <button
            onClick={() => setSelected("update")}
            className="flex items-center justify-center rounded-2xl bg-black/60 p-8 text-white font-bold text-xl shadow-lg hover:bg-black/80 transition"
          >
            ✏️ Atualizar Pessoa
          </button>
          <button
            onClick={() => setSelected("delete")}
            className="flex items-center justify-center rounded-2xl bg-black/60 p-8 text-white font-bold text-xl shadow-lg hover:bg-black/80 transition"
          >
            🗑️ Deletar Pessoa
          </button>
          <button
            onClick={() => setSelected("list")}
            className="flex items-center justify-center rounded-2xl bg-black/60 p-8 text-white font-bold text-xl shadow-lg hover:bg-black/80 transition"
          >
            📋 Listar Pessoas
          </button>
        </div>
      )}

      {selected === "create" && (
        <div className="w-full max-w-2xl">
          <PessoaFormCard />
          <button
            onClick={() => setSelected(null)}
            className="mt-4 px-4 py-2 rounded-lg bg-gray-700 text-white hover:bg-gray-600"
          >
            ⬅ Voltar ao Menu
          </button>
        </div>
      )}

      {selected === "update" && (
        <div className="w-full max-w-2xl">
          <PessoaUpdateForm />
          <button
            onClick={() => setSelected(null)}
            className="mt-4 px-4 py-2 rounded-lg bg-gray-700 text-white hover:bg-gray-600"
          >
            ⬅ Voltar ao Menu
          </button>
        </div>
      )}

      {selected === "delete" && (
        <div className="w-full max-w-4xl">
          <DeleteForm />
          <button
            onClick={() => setSelected(null)}
            className="mt-4 px-4 py-2 rounded-lg bg-gray-700 text-white hover:bg-gray-600"
          >
            ⬅ Voltar ao Menu
          </button>
        </div>
      )}

      {selected === "list" && (
        <div className="w-full max-w-4xl">
          <SearchForm />
          <button
            onClick={() => setSelected(null)}
            className="mt-4 px-4 py-2 rounded-lg bg-gray-700 text-white hover:bg-gray-600"
          >
            ⬅ Voltar ao Menu
          </button>
        </div>
      )}
    </div>
  );
}
