"use client";

import axios from "axios";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { pessoaSchema, PessoaForm } from "../schemas/PessoaSchema";

export default function PessoaFormCard() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PessoaForm>({
    resolver: zodResolver(pessoaSchema),
  });

  const onSubmit = async (data: PessoaForm) => {
    try {
      const response = await axios.post(
        "http://localhost:5217/api/v1/pessoas",
        data,
        { headers: { "Content-Type": "application/json" } }
      );

      if (response.status === 201 || response.status === 200) {
        alert("Pessoa cadastrada com sucesso!");
        reset();
      }
    } catch (error) {
      console.error(error);
      alert("Erro: " + "Falha na conexão com a API");
    }
  };

  return (
    <div className="w-[800px] rounded-2xl bg-gradient-to-br from-black/70 to-black/50 p-8 shadow-2xl backdrop-blur-lg text-white">
      <h2 className="mb-6 text-2xl font-semibold text-center">
        Cadastrar Pessoa
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <div className="flex gap-4">
          <div className="flex flex-col w-full gap-3">
            <label>Digite seu nome:</label>
            <input
              type="text"
              placeholder="Nome"
              {...register("nome")}
              className="rounded-xl bg-black/40 p-3 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            {errors.nome && <p className="text-red-400">{errors.nome.message}</p>}

            <label>Genero:</label>
            <select
              {...register("sexo")}
              className="rounded-xl bg-black/40 p-3.5 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              <option value="">Selecione</option>
              <option value="masculino">Masculino</option>
              <option value="feminino">Feminino</option>
              <option value="outros">Outros</option>
            </select>
            {errors.sexo && <p className="text-red-400">{errors.sexo.message}</p>}

            <label>Email:</label>
            <input
              type="email"
              placeholder="Email"
              {...register("email")}
              className="rounded-xl bg-black/40 p-3 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            {errors.email && <p className="text-red-400">{errors.email.message}</p>}

            <label>Data de Nascimento:</label>
            <input
              type="date"
              {...register("dataNascimento")}
              className="rounded-xl bg-black/40 p-3 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            {errors.dataNascimento && (
              <p className="text-red-400">{errors.dataNascimento.message}</p>
            )}
          </div>

          <div className="flex flex-col w-full gap-3">
            <label>Naturalidade:</label>
            <input
              type="text"
              placeholder="Naturalidade"
              {...register("naturalidade")}
              className="rounded-xl bg-black/40 p-3 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />

            <label>Nacionalidade:</label>
            <input
              type="text"
              placeholder="Nacionalidade"
              {...register("nacionalidade")}
              className="rounded-xl bg-black/40 p-3 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />

            <label>CPF:</label>
            <input
              type="text"
              placeholder="CPF"
              {...register("cpf")}
              className="rounded-xl bg-black/40 p-3 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            {errors.cpf && <p className="text-red-400">{errors.cpf.message}</p>}

            <label>Endereço:</label>
            <input
              type="text"
              placeholder="Endereço"
              {...register("endereco")}
              className="rounded-xl bg-black/40 p-3 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            {errors.endereco && <p className="text-red-400">{errors.endereco.message}</p>}
          </div>
        </div>

        <div className="flex gap-4 mt-4">
          <button
            type="submit"
            className="flex-1 rounded-xl bg-orange-500 py-3 font-bold text-white transition hover:bg-orange-600"
          >
            Cadastrar
          </button>
          <button
            type="button"
            onClick={() => reset()}
            className="flex-1 rounded-xl bg-zinc-950 py-3 font-bold text-white transition hover:bg-gray-600"
          >
            Limpar
          </button>
        </div>
      </form>
    </div>
  );
}
