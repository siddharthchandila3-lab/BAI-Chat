import { sendMessage } from "./api";

export async function chat(message: string) {
  return await sendMessage(message);
}