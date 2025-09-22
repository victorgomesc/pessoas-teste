import { z } from "zod";

export const pessoaSchema = z.object({
  nome: z
    .string()
    .min(2, "O nome deve ter pelo menos 2 caracteres")
    .max(100, "O nome pode ter no máximo 100 caracteres"),

  sexo: z.enum(["masculino", "feminino", "outros"]).optional(),

  email: z
    .string()
    .email("E-mail inválido")
    .optional()
    .or(z.literal("")), 

  dataNascimento: z
    .string()
    .refine((val) => !isNaN(Date.parse(val)), {
      message: "Data de nascimento inválida",
    }),

  naturalidade: z.string().optional(),
  nacionalidade: z.string().optional(),

  cpf: z
    .string()
    .regex(/^\d{11}$/, "O CPF deve conter exatamente 11 dígitos numéricos"),

  endereco: z.string().min(1, "Endereço é obrigatório").optional(),
});

export type PessoaForm = z.infer<typeof pessoaSchema>;
