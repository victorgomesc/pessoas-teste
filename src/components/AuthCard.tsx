"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  userRegisterSchema,
  userLoginSchema,
  UserRegisterForm,
  UserLoginForm,
} from "../schemas/UserSchema"; 
import axios from "axios"; 

export default function SignUpCard() {
  const [tab, setTab] = useState<"signup" | "signin">("signup");
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UserRegisterForm | UserLoginForm>({
    resolver: zodResolver(tab === "signup" ? userRegisterSchema : userLoginSchema),
  });

  async function onSubmit(data: UserRegisterForm | UserLoginForm) {
    try {
      if (tab === "signup") {
        await axios.post("http://localhost:5217/api/users/register", data);
        alert("✅ Usuário cadastrado com sucesso!");
        setTab("signin");
      } else {
        const res = await axios.post("http://localhost:5217/api/users/login", data);
        localStorage.setItem("token", res.data.token);
        alert("🔑 Login realizado com sucesso!");
        router.push("/home");
      }
    } catch (err) {
      console.log(err)
      console.error(err);
      alert("❌ Erro: Falha na autenticação");
    }
  }

  return (
    <div className="flex items-center justify-center h-screen">
      <div className="relative w-[400px] rounded-3xl bg-black/40 backdrop-blur-lg p-6 text-white shadow-xl border border-white/10">
        {/* Tabs */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex space-x-2 bg-black/40 rounded-full p-1">
            <button
              onClick={() => setTab("signup")}
              className={`px-4 py-2 rounded-full text-sm font-medium ${
                tab === "signup"
                  ? "bg-white text-black"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              Sign up
            </button>
            <button
              onClick={() => setTab("signin")}
              className={`px-4 py-2 rounded-full text-sm font-medium ${
                tab === "signin"
                  ? "bg-white text-black"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              Sign in
            </button>
          </div>
          <button className="text-gray-300 hover:text-white">✕</button>
        </div>

        <h2 className="text-2xl font-semibold mb-6">
          {tab === "signup" ? "Create an account" : "Welcome back"}
        </h2>

        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <input
              type="text"
              placeholder="Username"
              {...register("username")}
              className="w-full px-4 py-3 rounded-lg bg-black/60 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
            {errors.username && (
              <p className="text-red-400 text-sm mt-1">
                {errors.username.message as string}
              </p>
            )}
          </div>

          {tab === "signup" && (
            <div>
              <input
                type="email"
                placeholder="Enter your email"
                {...register("email")}
                className="w-full px-4 py-3 rounded-lg bg-black/60 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
              {"email" in errors && errors.email && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.email.message as string}
                </p>
              )}
            </div>
          )}

          <div>
            <input
              type="password"
              placeholder="Enter your password"
              {...register("password")}
              className="w-full px-4 py-3 rounded-lg bg-black/60 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
            {errors.password && (
              <p className="text-red-400 text-sm mt-1">
                {errors.password.message as string}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-gradient-to-r from-orange-400 to-orange-600 text-black font-semibold hover:opacity-90 transition"
          >
            {tab === "signup" ? "Create an account" : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
}
