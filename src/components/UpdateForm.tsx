"use client";

import axios from "axios";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  pessoaUpdateSchema,
  PessoasUpdateForm,
} from "../schemas/pessoaUpdateSchema";

export default function PessoaUpdateForm() {
  const [searchCpf, setSearchCpf] = useState("");
  const [loaded, setLoaded] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PessoasUpdateForm>({
    resolver: zodResolver(pessoaUpdateSchema),
    defaultValues: {
      id: 0,
      nome: "",
      sexo: "",
      email: "",
      dataNascimento: "",
      naturalidade: "",
      nacionalidade: "",
      cpf: "",
      endereco: "",
    },
  });

  const handleSearch = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5217/api/v1/pessoas/cpf?cpf=${searchCpf}`
      );
      reset(res.data); 
      setLoaded(true);
    } catch {
      alert("❌ Pessoa não encontrada");
    }
  };

  const onSubmit = async (data: PessoasUpdateForm) => {
    try {
      await axios.put(
        `http://localhost:5217/api/v1/pessoas/${data.id}`,
        data,
        { headers: { "Content-Type": "application/json" } }
      );
      alert("✅ Pessoa atualizada com sucesso!");
    } catch (error) {
        console.log(error)
      alert("Erro: " + "Falha na atualização");
    }
  };

  return (
    <div className="w-[800px] rounded-2xl bg-gradient-to-br from-black/70 to-black/50 p-8 shadow-2xl backdrop-blur-lg text-white">
      <h2 className="mb-6 text-2xl font-semibold text-center">
        Atualizar Pessoa
      </h2>

      {!loaded && (
        <div className="flex gap-3 mb-6">
          <input
            type="text"
            placeholder="Digite o CPF da pessoa"
            value={searchCpf}
            onChange={(e) => setSearchCpf(e.target.value)}
            className="flex-1 rounded-xl bg-black/40 p-3 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
          <button
            onClick={handleSearch}
            className="px-4 py-2 rounded-xl bg-orange-500 font-bold hover:bg-orange-600"
          >
            Buscar
          </button>
        </div>
      )}

      {loaded && (
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <div className="flex gap-4">
            <div className="flex flex-col w-full gap-3">
              <label>Nome:</label>
              <input
                type="text"
                {...register("nome")}
                className="rounded-xl bg-black/40 p-3 text-white"
              />
              {errors.nome && (
                <p className="text-red-400">{errors.nome.message}</p>
              )}

              <label>Gênero:</label>
              <select
                {...register("sexo")}
                className="rounded-xl bg-black/40 p-3 text-white"
              >
                <option value="">Selecione</option>
                <option value="masculino">Masculino</option>
                <option value="feminino">Feminino</option>
                <option value="outros">Outros</option>
              </select>

              <label>Email:</label>
              <input
                type="email"
                {...register("email")}
                className="rounded-xl bg-black/40 p-3 text-white"
              />
              {errors.email && (
                <p className="text-red-400">{errors.email.message}</p>
              )}

              <label>Data de Nascimento:</label>
              <input
                type="date"
                {...register("dataNascimento")}
                className="rounded-xl bg-black/40 p-3 text-white"
              />
              {errors.dataNascimento && (
                <p className="text-red-400">
                  {errors.dataNascimento.message}
                </p>
              )}
            </div>

            <div className="flex flex-col w-full gap-3">
              <label>Naturalidade:</label>
              <input
                type="text"
                {...register("naturalidade")}
                className="rounded-xl bg-black/40 p-3 text-white"
              />

              <label>Nacionalidade:</label>
              <input
                type="text"
                {...register("nacionalidade")}
                className="rounded-xl bg-black/40 p-3 text-white"
              />

              <label>CPF:</label>
              <input
                type="text"
                {...register("cpf")}
                className="rounded-xl bg-black/40 p-3 text-white"
              />
              {errors.cpf && (
                <p className="text-red-400">{errors.cpf.message}</p>
              )}

              <label>Endereço:</label>
              <input
                type="text"
                {...register("endereco")}
                className="rounded-xl bg-black/40 p-3 text-white"
              />
              {errors.endereco && (
                <p className="text-red-400">{errors.endereco.message}</p>
              )}
            </div>
          </div>

          <div className="flex gap-4 mt-4">
            <button
              type="submit"
              className="flex-1 rounded-xl bg-orange-500 py-3 font-bold text-white hover:bg-orange-600"
            >
              Atualizar
            </button>
            <button
              type="button"
              onClick={() => setLoaded(false)}
              className="flex-1 rounded-xl bg-zinc-950 py-3 font-bold text-white hover:bg-gray-600"
            >
              Cancelar
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
