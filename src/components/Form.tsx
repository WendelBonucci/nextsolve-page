"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { social } from "./site";

const schema = z.object({
  nome: z.string().trim().min(2, "Digite seu nome").max(100),
  email: z.string().trim().max(180).email("Confira o e-mail"),
  telefone: z
    .string()
    .trim()
    .regex(/^[+()0-9 .-]+$/, "Confira o telefone")
    .refine(
      (v) => /^(55)?[1-9]\d{9,10}$/.test(v.replace(/\D/g, "")),
      "Inclua o DDD e o telefone",
    ),
  mensagem: z
    .string()
    .trim()
    .min(10, "Conte um pouco mais sobre o projeto")
    .max(2000),
});
type Fields = z.infer<typeof schema>;
export default function Form() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Fields>({ resolver: zodResolver(schema) });
  const [status, set] = useState("");
  async function send(data: Fields) {
    set("");
    const service = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
      template = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
      key = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
    if (!service || !template || !key) {
      set("O envio por e-mail está indisponível. Use o WhatsApp abaixo.");
      return;
    }
    try {
      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.send(
        service,
        template,
        {
          ...data,
          documento: "Não solicitado",
          time: new Date().toLocaleString("pt-BR"),
        },
        key,
      );
      reset();
      set("Mensagem enviada. Obrigado pelo contato!");
    } catch {
      set("Não foi possível enviar. Tente novamente ou use o WhatsApp.");
    }
  }
  return (
    <form noValidate onSubmit={handleSubmit(send)}>
      {(["nome", "email", "telefone", "mensagem"] as const).map((k, i) => (
        <label key={k} htmlFor={k}>
          {["Nome", "E-mail", "Telefone com DDD", "Como podemos ajudar?"][i]}
          {k === "mensagem" ? (
            <textarea
              id={k}
              rows={5}
              maxLength={2000}
              {...register(k)}
              required
            />
          ) : (
            <input
              id={k}
              required
              type={["text", "email", "tel"][i]}
              autoComplete={["name", "email", "tel"][i]}
              maxLength={[100, 180, 22][i]}
              {...register(k)}
            />
          )}
          {errors[k] && <span role="alert">{errors[k]?.message}</span>}
        </label>
      ))}
      <p>
        Usamos os dados para responder ao contato.{" "}
        <Link href="/Policy">Ver política de privacidade</Link>
      </p>
      <button type="submit" disabled={isSubmitting} className="btn">
        {isSubmitting ? "Enviando…" : "Enviar mensagem ↗"}
      </button>
      <output>{status}</output>
      <a href={social.WhatsApp}>Conversar pelo WhatsApp ↗</a>
    </form>
  );
}
