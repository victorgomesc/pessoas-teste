import { z } from "zod";

export const pessoaUpdateSchema = z.object({
  id: z.number().min(1, "ID inválido"),
  nome: z.string().min(3, "Nome deve ter no mínimo 3 caracteres"),
  sexo: z.enum(["masculino", "feminino", "outros", ""]).optional(),
  email: z.string().email("E-mail inválido").optional(),
  dataNascimento: z.string().nonempty("Data de nascimento obrigatória"),
  naturalidade: z.string().optional(),
  nacionalidade: z.string().optional(),
  cpf: z
    .string()
    .regex(/^\d{11}$/, "CPF deve conter exatamente 11 dígitos numéricos"),
  endereco: z.string().min(5, "Endereço deve ter no mínimo 5 caracteres"),
});

export type PessoasUpdateForm = z.infer<typeof pessoaUpdateSchema>;
