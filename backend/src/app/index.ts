import { Token } from "@/domain/value_objects/token";

const token = Token.generate(32)
console.log("token raw:", token.value)
console.log("token hash:", token.hash)

console.log("verify:", token.verify(token.hash))