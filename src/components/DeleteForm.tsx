"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import { Trash2 } from "lucide-react";

interface Pessoa {
  id: number;
  nome: string;
  cpf: string;
  email?: string;
  dataNascimento?: string;
  nacionalidade?: string;
  naturalidade?: string;
}

export default function DeleteForm() {
  const [searchType, setSearchType] = useState<"nome" | "cpf" | "id" | "todos">("todos");
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Pessoa[]>([]);
  const [loading, setLoading] = useState(false);

  async function fetchAll() {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:5217/api/v1/pessoas");
      setResults(res.data);
    } catch {
      alert("❌ Erro ao carregar pessoas");
    } finally {
      setLoading(false);
    }
  }

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      let url = "http://localhost:5217/api/pessoas";

      if (searchType === "id" && query) {
        url = `http://localhost:5217/api/pessoas/${query}`;
      } else if (searchType === "nome" && query) {
        url = `http://localhost:5217/api/pessoas/nome?nome=${query}`;
      } else if (searchType === "cpf" && query) {
        url = `http://localhost:5217/api/pessoas/cpf?cpf=${query}`;
      }

      const res = await axios.get(url);
      const data = Array.isArray(res.data) ? res.data : [res.data];
      setResults(data);
    } catch {
      alert("❌ Erro ao buscar pessoas");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: number) {
    if (!confirm("Tem certeza que deseja excluir esta pessoa?")) return;

    try {
      await axios.delete(`http://localhost:5217/api/pessoas/${id}`);
      setResults(results.filter((p) => p.id !== id));
      alert("✅ Pessoa excluída com sucesso!");
    } catch {
      alert("❌ Erro ao excluir pessoa");
    }
  }

  useEffect(() => {
    fetchAll();
  }, []);

  return (
    <div className="p-6 max-w-5xl mx-auto text-white">
      <div className="bg-zinc-900 border border-gray-700 rounded-2xl shadow-lg p-6">
        <h2 className="text-2xl font-bold mb-4">Deletar Pessoas</h2>

        <form onSubmit={handleSearch} className="flex gap-3 mb-6">
          <select
            value={searchType}
            onChange={(e) =>
              setSearchType(e.target.value as "nome" | "cpf" | "id" | "todos")
            }
            className="px-3 py-2 rounded-lg bg-black/60 border border-gray-600"
          >
            <option value="todos">Todos</option>
            <option value="id">ID</option>
            <option value="nome">Nome</option>
            <option value="cpf">CPF</option>
          </select>

          {searchType !== "todos" && (
            <input
              type="text"
              placeholder={`Digite o ${searchType}`}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 px-3 py-2 rounded-lg bg-black/60 border border-gray-600 placeholder-gray-400"
            />
          )}

          <button
            type="submit"
            className="px-4 py-2 bg-orange-500 rounded-lg font-bold hover:bg-orange-600 transition"
            disabled={loading}
          >
            {loading ? "Buscando..." : "Buscar"}
          </button>
        </form>

        {results.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full border border-gray-700 rounded-lg overflow-hidden">
              <thead className="bg-black/70">
                <tr>
                  <th className="p-3 text-left">ID</th>
                  <th className="p-3 text-left">Nome</th>
                  <th className="p-3 text-left">CPF</th>
                  <th className="p-3 text-left">Email</th>
                  <th className="p-3 text-left">Ações</th>
                </tr>
              </thead>
              <tbody>
                {results.map((pessoa) => (
                  <tr key={pessoa.id} className="border-t border-gray-700 hover:bg-zinc-800 transition">
                    <td className="p-3">{pessoa.id}</td>
                    <td className="p-3">{pessoa.nome}</td>
                    <td className="p-3">{pessoa.cpf}</td>
                    <td className="p-3">{pessoa.email || "-"}</td>
                    <td className="p-3">
                      <button
                        onClick={() => handleDelete(pessoa.id)}
                        className="text-red-500 hover:text-red-700 transition"
                      >
                        <Trash2 size={20} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          !loading && <p className="text-gray-400">Nenhum resultado encontrado</p>
        )}
      </div>
    </div>
  );
}
