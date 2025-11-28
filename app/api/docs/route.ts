import { prisma } from "@/lib/prisma";

export async function GET() {
  const users = await prisma.document.findMany();
    return new Response(JSON.stringify(users),{status:200,headers:{"Content-Type":"application/json"}});
}
export async function POST(req: Request) {
  const body = await req.json();
  const user = await prisma.document.create({
    data: {
      name: body.name,
      createdAt: body.createdAt,
    },
  });
  return new Response(JSON.stringify(user), {
    status: 201,
    headers: { "Content-Type": "application/json" },
  });
}