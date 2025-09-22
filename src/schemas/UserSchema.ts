import { z } from "zod";

export const userRegisterSchema = z.object({
  username: z
    .string()
    .min(3, "O username deve ter pelo menos 3 caracteres")
    .max(50, "O username pode ter no máximo 50 caracteres"),

  email: z.string().email("E-mail inválido"),

  password: z
    .string()
    .min(6, "A senha deve ter pelo menos 6 caracteres")
    .max(100, "A senha pode ter no máximo 100 caracteres"),
});

export const userLoginSchema = z.object({
  username: z.string().min(1, "Usuário é obrigatório"),
  password: z.string().min(1, "Senha é obrigatória"),
});

export type UserRegisterForm = z.infer<typeof userRegisterSchema>;
export type UserLoginForm = z.infer<typeof userLoginSchema>;
